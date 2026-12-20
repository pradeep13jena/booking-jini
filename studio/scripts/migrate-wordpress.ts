// Copies blog posts from the old WordPress site into Sanity.
// Uses your `sanity login` session (--with-user-token), so no API token is needed.
// Full guide: docs/blog-migration-and-writing.md
//
//   npm run migrate:wp -- --slug my-post-slug --dry-run    preview only: writes migration-output/<slug>.json
//   npm run migrate:wp -- --slug my-post-slug              import as a draft (review and Publish in Studio)
//   npm run migrate:wp -- --slug a,b,c --publish           import and publish straight away
//   npm run migrate:wp -- --all --dry-run                  preview every post
//
// Flags:
//   --slug a,b      WordPress slugs to migrate (comma-separated)
//   --all           every published WordPress post (instead of --slug)
//   --dry-run       no uploads, no writes: saves the converted posts to migration-output/
//   --publish       write published documents (default: drafts, which the site doesn't show)
//   --replace       overwrite posts already migrated (default: skip them, so Studio edits are kept)
//
// Safe to re-run. Every document it makes has an ID starting with "wp-", so they are easy
// to find (*[string::startsWith(_id, "wp-") || string::startsWith(_id, "drafts.wp-")]) and to remove.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import type { SanityClient } from "@sanity/client";
import { getCliClient } from "sanity/cli";

import { newPathForWordPressPath, WP_HOSTS } from "../../src/lib/redirects/wordpress";
import { apiVersion } from "../env";
import { RESERVED_POST_SLUGS } from "../schemaTypes/reservedSlugs";
import { JSDOM } from "jsdom";

import { POST_FIXES } from "./lib/wordpress-fixes";
import { htmlToPortableText, htmlToText, prepareHtml, truncate, type BodyBlock } from "./lib/wordpress-html";

const WP_BASE = "https://bookingjini.com";
const WP_API = `${WP_BASE}/wp-json/wp/v2`;
const OUTPUT_DIR = path.resolve("migration-output");
const FETCH_TIMEOUT_MS = 30_000;

// Schema limits (keep in step with schemaTypes/post.ts)
const TITLE_MAX = 120;
const EXCERPT_MAX = 220;
const COVER_LABEL_MAX = 16;

// WordPress categories that are flags, not topics: they set `featured` instead of `category`
const FLAG_CATEGORIES = new Set(["featured"]);

// WordPress's default category (ID 1, named "Marketing" on bookingjini.com), used for posts with no topic
const DEFAULT_CATEGORY = { id: 1, name: "Marketing", slug: "marketing", taxonomy: "category" };

// ---- WordPress types (only the fields we use) ----

type WpTerm = { id: number; name: string; slug: string; taxonomy: string };
type WpAuthor = { id: number; name: string; slug: string };
type WpPost = {
  id: number;
  slug: string;
  status: string;
  date_gmt: string;
  link: string;
  featured_media: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  yoast_head_json?: { title?: string; description?: string; og_image?: { url: string }[] };
  _embedded?: { author?: WpAuthor[]; "wp:term"?: WpTerm[][] };
};

// ---- Args ----

const argv = process.argv.slice(2);
const flags = new Set(argv.filter((arg) => arg.startsWith("--")));
const slugArg = argv[argv.indexOf("--slug") + 1];
const slugs = flags.has("--slug") && slugArg && !slugArg.startsWith("--")
  ? slugArg.split(",").map((slug) => slug.trim()).filter(Boolean)
  : [];
const DRY_RUN = flags.has("--dry-run");
const PUBLISH = flags.has("--publish");
const REPLACE = flags.has("--replace");
const ALL = flags.has("--all");

const client: SanityClient = getCliClient({ apiVersion });

// ---- Network helpers ----

async function fetchWithTimeout(url: string): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json, image/*" } });
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
    return response;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson<T>(url: string): Promise<{ data: T; totalPages: number }> {
  const response = await fetchWithTimeout(url);
  return { data: (await response.json()) as T, totalPages: Number(response.headers.get("x-wp-totalpages") ?? 1) };
}

// Every published post, 100 per page
async function fetchAllPosts(): Promise<WpPost[]> {
  const posts: WpPost[] = [];
  for (let page = 1, totalPages = 1; page <= totalPages; page++) {
    const result = await fetchJson<WpPost[]>(`${WP_API}/posts?per_page=100&page=${page}&status=publish&_embed=author,wp:term`);
    posts.push(...result.data);
    totalPages = result.totalPages;
  }
  return posts;
}

async function fetchPostsBySlug(wanted: string[]): Promise<WpPost[]> {
  const posts: WpPost[] = [];
  for (const slug of wanted) {
    const { data } = await fetchJson<WpPost[]>(`${WP_API}/posts?slug=${encodeURIComponent(slug)}&_embed=author,wp:term`);
    if (data[0]) posts.push(data[0]);
    else console.warn(`  ! No published WordPress post with slug "${slug}". Check the spelling.`);
  }
  return posts;
}

// ---- Images ----

const assetCache = new Map<string, string>();

// Uploads an image once. Sanity also de-duplicates by file content, and `source.id` lets
// a re-run find the existing asset without downloading again.
async function uploadImage(url: string): Promise<string | undefined> {
  if (assetCache.has(url)) return assetCache.get(url);
  if (DRY_RUN) {
    const placeholder = `image-DRYRUN-${assetCache.size + 1}`;
    assetCache.set(url, placeholder);
    return placeholder;
  }
  try {
    const existing = await client.fetch<string | null>(
      `*[_type == "sanity.imageAsset" && source.name == "wordpress" && source.id == $url][0]._id`,
      { url }
    );
    if (existing) {
      assetCache.set(url, existing);
      return existing;
    }
    const response = await fetchWithTimeout(url);
    const buffer = Buffer.from(await response.arrayBuffer());
    const filename = decodeURIComponent(new URL(url).pathname.split("/").pop() ?? "image");
    const asset = await client.assets.upload("image", buffer, {
      filename,
      source: { name: "wordpress", id: url, url },
    });
    assetCache.set(url, asset._id);
    return asset._id;
  } catch (error) {
    console.warn(`  ! Image skipped (${(error as Error).message}): ${url}`);
    return undefined;
  }
}

// ---- Links ----

// Links to the old site become links to the new one, using the same map as the 301 redirects
// (src/lib/redirects/wordpress.ts): /<post-slug>/ → /<post-slug>, /booking-engine/ → /platform?…
// Old-site links with no new page are kept as they are and reported (`unmapped`), so they can be fixed.
// Unsupported schemes (javascript:, data:) are dropped; their text stays.
function makeHrefRewriter(unmapped: Set<string>) {
  return (href: string): string | null => {
    const trimmed = href.trim();
    if (!trimmed) return null;
    if (/^(mailto:|tel:|#)/i.test(trimmed)) return trimmed;
    if (trimmed.startsWith("/")) return newPathForWordPressPath(trimmed.split(/[?#]/)[0]!) ?? trimmed;
    let url: URL;
    try {
      url = new URL(trimmed);
    } catch {
      return null;
    }
    if (!["http:", "https:"].includes(url.protocol)) return null;
    if (WP_HOSTS.includes(url.hostname.toLowerCase())) {
      if (url.pathname === "/" || url.pathname === "") return "/";
      const mapped = newPathForWordPressPath(url.pathname);
      if (mapped) return mapped;
      unmapped.add(trimmed);
    }
    return trimmed;
  };
}

// ---- Categories and authors ----

function termsOf(post: WpPost, taxonomy: string): WpTerm[] {
  return (post._embedded?.["wp:term"] ?? []).flat().filter((term) => term.taxonomy === taxonomy);
}

// Created once and never overwritten, so renames made in Studio are kept.
// Category slugs must be unique (they are URLs: /blog/category/<slug>), so an existing
// category with the same slug is reused instead of making a duplicate.
async function ensureCategory(term: WpTerm): Promise<string> {
  const _id = `wp-category-${term.id}`;
  const clash = await client.fetch<string | null>(
    `*[_type == "category" && slug.current == $slug && _id != $id && !(_id in path("drafts.**"))][0]._id`,
    { slug: term.slug, id: _id }
  );
  if (clash?.startsWith("dummy-")) {
    // Dummy content is deleted before launch; pointing real posts at it would block that delete
    throw new Error(
      `Category slug "${term.slug}" is used by dummy content (${clash}). Remove the dummy blog content first (see the guide).`
    );
  }
  if (clash) return clash;
  if (!DRY_RUN) {
    await client.createIfNotExists({
      _id,
      _type: "category",
      title: htmlToText(term.name),
      slug: { _type: "slug", current: term.slug },
    });
  }
  return _id;
}

async function ensureAuthor(author: WpAuthor): Promise<string> {
  const _id = `wp-author-${author.id}`;
  if (!DRY_RUN) await client.createIfNotExists({ _id, _type: "author", name: author.name });
  return _id;
}

// ---- One post ----

// Yoast titles look like "Post title - Bookingjini …"; keep only the part we want
function seoTitle(post: WpPost, title: string): string | undefined {
  const raw = htmlToText(post.yoast_head_json?.title ?? "").split(/\s[-–|]\sBookingjini/i)[0]?.trim();
  return raw && raw !== title ? raw : undefined;
}

// "Revenue Quick Tips" → "Revenue": the category name, or its first word when too long for the card
function shortLabel(name: string): string {
  return name.length <= COVER_LABEL_MAX ? name : name.split(/\s+/)[0]!.slice(0, COVER_LABEL_MAX);
}

type BuildResult = { doc: Record<string, unknown> & { _id: string; _type: string }; warnings: string[] };

async function buildPost(post: WpPost, rewriteHref: (href: string) => string | null): Promise<BuildResult> {
  const warnings: string[] = [];
  // Hand fixes for posts that need them (scripts/lib/wordpress-fixes.ts)
  const fix = POST_FIXES[post.slug];
  const title = fix?.title ?? htmlToText(post.title.rendered);
  let content = post.content.rendered;
  if (fix?.html) {
    const document = new JSDOM(content).window.document;
    fix.html(document);
    content = document.body.innerHTML;
  }
  if (title.length > TITLE_MAX) warnings.push(`Title is ${title.length} characters (max ${TITLE_MAX}); shorten it in Studio.`);

  // Category: first non-flag category. "Featured" sets the featured switch instead.
  const categories = termsOf(post, "category");
  const featured = categories.some((term) => FLAG_CATEGORIES.has(term.slug.toLowerCase()));
  let topic = categories.find((term) => !FLAG_CATEGORIES.has(term.slug.toLowerCase()));
  if (!topic) {
    // Only "Featured" (or nothing): the schema requires a topic, so use WordPress's default category
    topic = DEFAULT_CATEGORY;
    warnings.push(`No topic category in WordPress; put in "${DEFAULT_CATEGORY.name}". Change it in Studio if needed.`);
  }
  const categoryId = await ensureCategory(topic);

  const wpAuthor = post._embedded?.author?.[0];
  const authorId = wpAuthor?.id ? await ensureAuthor(wpAuthor) : undefined;
  if (!authorId) warnings.push("No author found; set one in Studio.");

  // Body: upload images first, so the converter can point at their asset IDs
  const imageIds = new Map<string, string>();
  for (const image of prepareHtml(content, title).images) {
    const id = await uploadImage(image.src);
    if (id) imageIds.set(image.src, id);
  }
  const { blocks, images, droppedLinks } = htmlToPortableText(content, {
    fallbackAlt: title,
    rewriteHref,
    assetIdFor: (src) => imageIds.get(src),
  });
  const failedImages = images.filter((image) => !imageIds.has(image.src)).length;
  if (failedImages) warnings.push(`${failedImages} body image(s) could not be copied.`);
  if (droppedLinks.length) warnings.push(`Dropped ${droppedLinks.length} unsupported link(s): ${droppedLinks.join(", ")}`);
  if (blocks.length === 0) warnings.push("Body came out empty; check the post in WordPress.");
  const fallbackAlts = images.filter((image) => image.alt === title).length;
  if (fallbackAlts) warnings.push(`${fallbackAlts} image(s) had no alt text in WordPress; used the post title. Improve it in Studio.`);

  // Cover: WordPress's featured image (Yoast's og:image). Only when the post really has one,
  // otherwise og:image is the site-wide default.
  const coverUrl = post.featured_media ? post.yoast_head_json?.og_image?.[0]?.url : undefined;
  let cover = coverUrl ? { assetId: await uploadImage(coverUrl), alt: title } : undefined;

  // No featured image: many posts open with a hero image in the body instead. If one sits in
  // the first 3 blocks, move it up to be the cover (so it isn't shown twice).
  if (!cover?.assetId) {
    const heroIndex = blocks.findIndex((block) => block._type === "image");
    if (heroIndex !== -1 && heroIndex < 3) {
      const hero = blocks.splice(heroIndex, 1)[0] as BodyBlock & { asset: { _ref: string }; alt?: string };
      cover = { assetId: hero.asset._ref, alt: hero.alt || title };
    }
  }
  // Still no image: the coloured card cover shows `coverLabel` (max 16 characters), not the long title
  const coverLabel = cover?.assetId ? undefined : shortLabel(htmlToText(topic.name));

  const excerpt = truncate(fix?.excerpt ?? htmlToText(post.excerpt.rendered).replace(/\s*\[(…|&hellip;|\.\.\.)\]\s*$/, ""), EXCERPT_MAX);
  if (!excerpt) warnings.push("Excerpt is empty; write one in Studio (it's required).");

  const seoDescription = htmlToText(post.yoast_head_json?.description ?? "") || undefined;
  const seoTitleValue = seoTitle(post, title);

  const baseId = `wp-post-${post.id}`;
  return {
    warnings,
    doc: {
      _id: PUBLISH ? baseId : `drafts.${baseId}`,
      _type: "post",
      title: truncate(title, TITLE_MAX),
      slug: { _type: "slug", current: post.slug },
      excerpt: excerpt || title.slice(0, EXCERPT_MAX),
      category: { _type: "reference", _ref: categoryId },
      ...(authorId && { author: { _type: "reference", _ref: authorId } }),
      // WordPress gives date_gmt without a timezone; it is UTC
      publishedAt: new Date(`${post.date_gmt}Z`).toISOString(),
      body: blocks as BodyBlock[],
      featured,
      coverTone: "orange",
      ...(coverLabel && { coverLabel }),
      ...(cover?.assetId && {
        coverImage: { _type: "image", asset: { _type: "reference", _ref: cover.assetId }, alt: cover.alt },
      }),
      ...((seoTitleValue || seoDescription) && {
        seo: { _type: "seo", ...(seoTitleValue && { title: seoTitleValue }), ...(seoDescription && { description: seoDescription }) },
      }),
    },
  };
}

// ---- Main ----

async function main() {
  if (!ALL && slugs.length === 0) {
    console.error("Pass --slug <slug>[,<slug>…] or --all. Example:\n  npm run migrate:wp -- --slug my-post --dry-run");
    process.exit(1);
  }
  const { projectId, dataset } = client.config();
  console.log(`${DRY_RUN ? "DRY RUN · " : ""}${PUBLISH ? "publish" : "draft"} mode · project ${projectId} · dataset ${dataset}\n`);

  const posts = ALL ? await fetchAllPosts() : await fetchPostsBySlug(slugs);
  if (DRY_RUN) await mkdir(OUTPUT_DIR, { recursive: true });

  const summary = { done: 0, skipped: 0, failed: 0 };
  for (const post of posts) {
    const baseId = `wp-post-${post.id}`;
    console.log(`• ${post.slug}`);
    try {
      // Skip posts already migrated (draft or published) unless --replace
      const existing = await client.fetch<string[]>(`*[_id in [$id, "drafts." + $id]]._id`, { id: baseId });
      if (existing.length && !REPLACE && !DRY_RUN) {
        console.log(`  – already in Sanity (${existing.join(", ")}). Use --replace to overwrite.`);
        summary.skipped++;
        continue;
      }
      // Never create a second post with a slug another post already uses
      const clash = await client.fetch<string | null>(
        `*[_type == "post" && slug.current == $slug && !(_id in [$id, "drafts." + $id])][0]._id`,
        { slug: post.slug, id: baseId }
      );
      if (clash) throw new Error(`Slug "${post.slug}" is already used by ${clash}.`);
      // Posts live at /<slug>, next to the site's pages: a page with the same name would hide the post
      if (RESERVED_POST_SLUGS.includes(post.slug.toLowerCase())) {
        throw new Error(`Slug "${post.slug}" is a page on the new site. Rename the post or the page first.`);
      }

      const unmapped = new Set<string>();
      const { doc, warnings } = await buildPost(post, makeHrefRewriter(unmapped));
      if (unmapped.size) {
        warnings.push(`Link(s) to old-site pages with no new page (they break when WordPress is switched off): ${[...unmapped].join(", ")}`);
      }
      warnings.forEach((warning) => console.warn(`  ! ${warning}`));

      if (DRY_RUN) {
        const file = path.join(OUTPUT_DIR, `${post.slug}.json`);
        await writeFile(file, JSON.stringify({ wordpressUrl: post.link, warnings, doc }, null, 2));
        console.log(`  ✓ preview saved to ${path.relative(process.cwd(), file)}`);
      } else {
        const transaction = client.transaction().createOrReplace(doc);
        // Publishing: remove an old draft so Studio doesn't show stale changes
        if (PUBLISH) transaction.delete(`drafts.${baseId}`);
        await transaction.commit();
        console.log(`  ✓ ${PUBLISH ? "published" : "saved as draft"}: ${doc._id}`);
      }
      summary.done++;
    } catch (error) {
      console.error(`  ✗ failed: ${(error as Error).message}`);
      summary.failed++;
    }
  }

  console.log(`\n${summary.done} ${DRY_RUN ? "previewed" : "migrated"}, ${summary.skipped} skipped, ${summary.failed} failed.`);
  if (!DRY_RUN && !PUBLISH && summary.done) console.log("Drafts don't show on the site: open them in Studio, check them and press Publish.");
  if (summary.failed) process.exitCode = 1;
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
