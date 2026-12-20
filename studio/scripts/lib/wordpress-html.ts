// Turns WordPress post HTML into Portable Text that fits schemaTypes/blockContent.ts.
// Pure functions only: no network and no Sanity writes. migrate-wordpress.ts handles both.

import { htmlToBlocks } from "@portabletext/block-tools";
import { createSchema, type ArraySchemaType, type ObjectSchemaType } from "sanity";
import { JSDOM } from "jsdom";

import { schemaTypes } from "../../schemaTypes";

// The post.body field type, compiled from the real schema, so the output can't drift from it
const compiled = createSchema({ name: "migration", types: schemaTypes });
const bodyType = (compiled.get("post") as ObjectSchemaType).fields.find((field) => field.name === "body")!
  .type as ArraySchemaType;

export type BodyBlock = { _type: string; _key: string } & Record<string, unknown>;

// An image in the body, before upload. `src` is the largest size WordPress has.
export type FoundImage = { src: string; alt: string; caption?: string };

// Elements that become a block of their own in Portable Text
const BLOCK_TAGS = new Set(["P", "H1", "H2", "H3", "H4", "H5", "H6", "UL", "OL", "LI", "BLOCKQUOTE", "FIGURE", "DIV", "ARTICLE", "SECTION", "TABLE"]);

// "&#8217;" → "’", tags stripped, whitespace collapsed
export function htmlToText(html: string): string {
  return (JSDOM.fragment(`<div>${html}</div>`).textContent ?? "").replace(/\s+/g, " ").trim();
}

// Cuts at a word boundary and adds "…" so it fits `max` characters
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:–—-]+$/, "")}…`;
}

// The biggest file in srcset (WordPress lists resized copies there), else src
function largestSrc(img: HTMLImageElement): string {
  const candidates = (img.getAttribute("srcset") ?? "")
    .split(",")
    .map((entry) => entry.trim().split(/\s+/))
    .map(([url, size]) => ({ url, width: Number.parseInt(size ?? "", 10) || 0 }))
    .filter((entry) => entry.url);
  candidates.sort((a, b) => b.width - a.width);
  return candidates[0]?.url ?? img.getAttribute("src") ?? "";
}

export type ConvertOptions = {
  // Fallback alt text: the schema requires alt on every body image
  fallbackAlt: string;
  // Rewrites a link's href; return null to drop the link but keep its text
  rewriteHref: (href: string) => string | null;
  // Turns an image into a Sanity asset id (or a placeholder on a dry run)
  assetIdFor: (src: string) => string | undefined;
};

// Step 1: clean the HTML so the converter sees only what the schema supports.
// Returns the cleaned HTML and every image it found, in order.
export function prepareHtml(html: string, fallbackAlt: string): { html: string; images: FoundImage[] } {
  const document = new JSDOM(html).window.document;
  const body = document.body;

  // Some posts have a whole page pasted in (<html><head><style>…). Keep only the content.
  body.querySelectorAll("style, script, noscript, iframe, form, input, button, svg, meta, title, link").forEach((el) => el.remove());

  // Headings: the schema has h2 and h3 only
  body.querySelectorAll("h1, h4, h5, h6").forEach((el) => {
    const replacement = document.createElement(el.tagName === "H1" ? "h2" : "h3");
    replacement.innerHTML = el.innerHTML;
    el.replaceWith(replacement);
  });

  // Images: pull every <img> out to a top-level <figure>, right after the block it sat in.
  // That way images inside paragraphs or links still become image blocks, never inline images.
  const images: FoundImage[] = [];
  body.querySelectorAll("img").forEach((img) => {
    const src = largestSrc(img);
    if (!/^https?:\/\//.test(src)) {
      img.remove();
      return;
    }
    const figure = img.closest("figure");
    const caption = figure?.querySelector("figcaption")?.textContent?.replace(/\s+/g, " ").trim() || undefined;
    const alt = img.getAttribute("alt")?.trim() || caption || fallbackAlt;
    images.push({ src, alt, caption });

    const clean = document.createElement("figure");
    const cleanImg = document.createElement("img");
    cleanImg.setAttribute("src", src);
    cleanImg.setAttribute("alt", alt);
    if (caption) cleanImg.setAttribute("data-caption", caption);
    clean.appendChild(cleanImg);

    // Climb to the outermost block that is a direct child of <body>, insert the clean
    // figure after it, and only then remove the original (the anchor may be the figure itself)
    let anchor: Element = figure ?? img;
    while (anchor.parentElement && anchor.parentElement !== body) anchor = anchor.parentElement;
    if (anchor.parentElement === body) anchor.after(clean);
    else body.appendChild(clean);
    (figure ?? img).remove();
  });

  // WordPress's database lost some characters and stored "?" instead:
  //   "?4,200" / "?1 crore" → ₹ (a "?" right before a digit)
  //   " ? " / " ??" on its own → a lost emoji or arrow: removed
  // A real question mark follows a word with no space, so it is never touched.
  const walker = document.createTreeWalker(body, 4 /* NodeFilter.SHOW_TEXT */);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    node.textContent = (node.textContent ?? "")
      .replace(/(^|[\s(])\?(?=\d)/g, "$1₹")
      .replace(/(^|\s)\?+(?=\s|$)/g, "$1")
      .replace(/ {2,}/g, " ");
  }

  // Remove blocks left empty (e.g. a <p> that only held an image)
  body.querySelectorAll("p, div, a, span, strong, em").forEach((el) => {
    if (!el.textContent?.trim() && !el.querySelector("img, br")) el.remove();
  });

  // Wrap stray top-level text in <p> so it isn't lost
  Array.from(body.childNodes).forEach((node) => {
    if (node.nodeType === node.TEXT_NODE && node.textContent?.trim()) {
      const p = document.createElement("p");
      p.textContent = node.textContent.trim();
      node.replaceWith(p);
    } else if (node.nodeType === node.ELEMENT_NODE && !BLOCK_TAGS.has((node as Element).tagName)) {
      const p = document.createElement("p");
      node.replaceWith(p);
      p.appendChild(node);
    }
  });

  return { html: body.innerHTML, images };
}

// Step 2: convert cleaned HTML into Portable Text that matches blockContent
export function htmlToPortableText(rawHtml: string, options: ConvertOptions): { blocks: BodyBlock[]; images: FoundImage[]; droppedLinks: string[] } {
  const { html, images } = prepareHtml(rawHtml, options.fallbackAlt);
  const droppedLinks: string[] = [];

  const blocks = htmlToBlocks(html, bodyType, {
    parseHtml: (input) => new JSDOM(input).window.document,
    matchers: {
      image: ({ context, props }) => {
        const assetId = props.src ? options.assetIdFor(props.src) : undefined;
        if (!assetId) return undefined; // download/upload failed: skip the image, keep the post
        return {
          _type: "image",
          _key: context.keyGenerator(),
          asset: { _type: "reference", _ref: assetId },
          alt: props.alt || options.fallbackAlt,
          ...(props["data-caption"] && { caption: props["data-caption"] }),
        };
      },
    },
  }) as BodyBlock[];

  const cleaned = blocks
    .map((block) => {
      if (block._type !== "block") return block;
      const markDefs = (block.markDefs as { _key: string; _type: string; href?: string }[] | undefined) ?? [];
      // Rewrite or drop links; dropped ones keep their text
      const kept = markDefs.flatMap((def) => {
        if (def._type !== "link") return [def];
        const href = def.href ? options.rewriteHref(def.href) : null;
        if (!href) {
          droppedLinks.push(def.href ?? "(empty)");
          return [];
        }
        return [{ ...def, href }];
      });
      const keptKeys = new Set(kept.map((def) => def._key));
      const definedKeys = new Set(markDefs.map((def) => def._key));
      const children = (block.children as { marks?: string[] }[]).map((child) => ({
        ...child,
        marks: (child.marks ?? []).filter((mark) => !definedKeys.has(mark) || keptKeys.has(mark)),
      }));
      return { ...block, markDefs: kept, children };
    })
    // Drop text blocks with no visible text (WordPress leaves many &nbsp; paragraphs)
    .filter((block) => {
      if (block._type !== "block") return true;
      const text = (block.children as { text?: string }[]).map((child) => child.text ?? "").join("");
      return text.replace(/\u00a0/g, " ").trim().length > 0;
    });

  return { blocks: cleaned, images, droppedLinks };
}
