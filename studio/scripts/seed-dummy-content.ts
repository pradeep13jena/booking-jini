// Loads dummy blog posts and customer stories into the dataset set in studio/.env.
// Uses your `sanity login` session (--with-user-token), so no API token is needed.
//
//   npm run seed           create dummy docs that don't exist yet (safe to re-run; keeps Studio edits)
//   npm run seed:replace   overwrite dummy docs with the versions in seed/dummy-content.ts
//   npm run seed:remove    delete every dummy doc (IDs starting with "dummy-") before launch

import { getCliClient } from "sanity/cli";

import { apiVersion } from "../env";
import { DUMMY_CASE_STUDIES } from "../seed/dummy-case-studies";
import { DUMMY_AUTHOR, DUMMY_CATEGORIES, DUMMY_POSTS, type BodyNode } from "../seed/dummy-content";

const client = getCliClient({ apiVersion });
const args = new Set(process.argv.slice(2));

// Converts the compact body format into Portable Text with stable keys
function toPortableText(postId: string, nodes: BodyNode[]) {
  const span = (key: string, text: string) => ({ _type: "span", _key: `${key}s`, text, marks: [] });
  const block = (key: string, text: string, style = "normal", list?: "bullet") => ({
    _type: "block",
    _key: key,
    style,
    markDefs: [],
    children: [span(key, text)],
    ...(list && { listItem: list, level: 1 }),
  });

  return nodes.flatMap((node, i) => {
    const key = `${postId.slice(-8)}${i}`;
    if ("h2" in node) return [block(key, node.h2, "h2")];
    if ("quote" in node) return [block(key, node.quote, "blockquote")];
    if ("list" in node) return node.list.map((item, j) => block(`${key}l${j}`, item, "normal", "bullet"));
    return [block(key, node.p)];
  });
}

type SeedDocument = { _id: string; _type: string } & Record<string, unknown>;

function buildDocuments(): SeedDocument[] {
  return [
    { _type: "author", ...DUMMY_AUTHOR },
    ...DUMMY_CATEGORIES.map(({ slug, ...category }) => ({
      _type: "category",
      ...category,
      slug: { _type: "slug", current: slug },
    })),
    ...DUMMY_POSTS.map((post) => ({
      _id: post.id,
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      excerpt: post.excerpt,
      publishedAt: post.publishedAt,
      featured: post.featured ?? false,
      coverLabel: post.coverLabel,
      coverTone: post.coverTone,
      category: { _type: "reference", _ref: post.categoryId },
      author: { _type: "reference", _ref: DUMMY_AUTHOR._id },
      body: toPortableText(post.id, post.body),
    })),
    ...DUMMY_CASE_STUDIES.map(({ id, slug, stats, body, ...story }) => ({
      _id: id,
      _type: "caseStudy",
      ...story,
      slug: { _type: "slug", current: slug },
      stats: stats.map((stat, i) => ({ _type: "stat", _key: `stat${i}`, ...stat })),
      body: toPortableText(id, body),
    })),
  ];
}

async function seed(replace: boolean) {
  const transaction = client.transaction();
  for (const doc of buildDocuments()) {
    if (replace) transaction.createOrReplace(doc);
    else transaction.createIfNotExists(doc);
  }
  const result = await transaction.commit();
  console.log(`${replace ? "Replaced" : "Seeded"} ${result.results.length} dummy documents.`);
}

async function remove() {
  // Includes unpublished drafts of dummy docs (drafts.dummy-…). One transaction,
  // so posts and the categories/author they reference are deleted together.
  const ids = await client.fetch<string[]>(`*[_id in path("dummy-**") || _id in path("drafts.dummy-**")]._id`);
  if (ids.length === 0) return console.log("No dummy documents found.");

  const transaction = client.transaction();
  ids.forEach((id) => transaction.delete(id));
  await transaction.commit();
  console.log(`Removed ${ids.length} dummy documents.`);
}

const run = args.has("--remove") ? remove() : seed(args.has("--replace"));

run.catch((error: unknown) => {
  console.error("Seeding failed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
