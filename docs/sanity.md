# Sanity CMS guide

How the Bookingjini marketing site (Next.js 16, App Router) uses Sanity: what it is, how it's set up, how to change it safely, and what's left to do. Sanity powers the **blog** and **customer stories**. Everything else on the site is static copy in `data.ts` files.

Last updated 2026-12-20. WordPress migration and the writer's guide: [`blog-migration-and-writing.md`](blog-migration-and-writing.md). The rest of the codebase: [`project-structure.md`](project-structure.md).

**Contents**

1. [Status](#1-status)
2. [What Sanity is, in this project](#2-what-sanity-is-in-this-project)
3. [Setup on a new machine](#3-setup-on-a-new-machine)
4. [Everyday commands](#4-everyday-commands)
5. [Key concepts](#5-key-concepts)
6. [The schemas in this project](#6-the-schemas-in-this-project)
7. [Changing a schema](#7-changing-a-schema)
8. [How the website reads content](#8-how-the-website-reads-content)
9. [Pages, pagination and search](#9-pages-pagination-and-search)
10. [Dummy content](#10-dummy-content)
11. [For editors](#11-for-editors)
12. [Deploying, hosting and rollback](#12-deploying-hosting-and-rollback)
13. [Troubleshooting](#13-troubleshooting)
14. [Decisions, open items and rules](#14-decisions-open-items-and-rules)

---

## 1. Status

| Area | State |
|---|---|
| Studio code (`studio/`) | Done. Schemas, seed script, config. Type-checks. |
| Website reading from Sanity | Done. Blog (`/resources`, `/blog/**`) and customer stories (`/customer-case-studies/**`). Type-checks and lints. |
| Sanity project | Created: name "Booking-jini", dataset `production`, plan shows **Growth Trial**. |
| Node | 22.24 installed through nvm-windows (Studio needs ≥ 22.12). |
| Env files | Root `.env.local` and `studio/.env` filled in. |
| Dummy content in Sanity | 13 posts, 4 categories, 1 author, 8 customer stories. |
| Tested against the real project | Yes, on the dev server: blog list, pages, categories, search, articles; customer stories list, pages, detail; 404s and redirects. |
| Studio deployed (`*.sanity.studio`) | **Not yet.** |
| Hosting env vars | **Not yet.** |

**Next steps, in order**

1. **Deploy the Studio:** `cd studio && npm run deploy`, pick a hostname (e.g. `bookingjini`). Then invite the writer and approver in sanity.io/manage → project → Members.
2. **Hosting:** add `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` to the host's environment variables. The build fails without them, on purpose and with a clear message.
3. **Billing:** confirm the Growth Trial falls back to Free afterwards. The brief assumed Free (Free has only Administrator/Viewer roles; Growth is $15/seat/month).
4. **Before launch:** `npm run backup`, then `npm run seed:remove` to delete all dummy content. See [section 10](#10-dummy-content).

---

## 2. What Sanity is, in this project

Sanity has three parts:

| Part | What it is | Where it lives here |
|---|---|---|
| **Content Lake** | Sanity's hosted database. Stores every document as JSON. | Sanity's cloud: project "Booking-jini", dataset `production` |
| **Studio** | The editing app writers use. A React app we configure with code. | `studio/` (runs at http://localhost:3333, later `<name>.sanity.studio`) |
| **API** | How the website reads content, using the **GROQ** query language. | Called from `src/lib/sanity/` on the server |

```
 Writer ──edits──▶ Studio (studio/) ──saves──▶ Content Lake (Sanity cloud)
                                                      │
                                     GROQ over HTTPS (public, read-only, CDN)
                                                      ▼
 Visitor ◀──HTML── Next.js site (src/) ── sanityFetch() in server components
```

Points that matter:

- **The Studio and the website are separate apps.** `studio/` is its own npm package with its own `node_modules`, and it is excluded from the root `tsconfig.json` and ESLint config. Run Studio commands inside `studio/`.
- **The schema lives in code, not in Sanity's cloud.** It only controls what the Studio *shows and validates*. The Content Lake accepts any JSON. That's why schema changes need care (see [section 7](#7-changing-a-schema)).
- **The website only reads.** It never writes to Sanity, and it only sees *published* content, never drafts.
- **The dataset is public (read-only).** Anyone with the project ID can read published content, which is normal for public website content. No token is needed to read it. Never put anything private in it.

---

## 3. Setup on a new machine

### 3.1 Node

The Studio (Sanity 6) needs **Node 22.12 or newer**. Next.js works on 22 too, so use one version for both.

This machine uses **nvm-windows**. Node lives at `C:\nvm4w\nodejs`. If a terminal says `node is not recognized`, restart VS Code (terminals keep the PATH from when VS Code started), or run this in that terminal:

```powershell
$env:Path = "C:\nvm4w\nodejs;" + $env:Path
node -v   # should print v22.x
```

### 3.2 Env files

Values come from sanity.io/manage → project "Booking-jini". **Never commit env files**; `.gitignore` already covers `.env*`. Each folder has a `.env.example` showing the keys.

| File | Keys | Read by |
|---|---|---|
| `.env.local` (root) | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET=production` | The website |
| `studio/.env` | `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET=production` | The Studio |

- The project ID and dataset name are public identifiers, not secrets.
- `SANITY_API_READ_TOKEN` (optional, root) is only needed if the dataset is ever made private. It must stay **server-only**: never rename it with a `NEXT_PUBLIC_` prefix, because that would put it in the browser bundle. The dataset is public, so it can be removed.
- **Do not** run the `npm create sanity` command Sanity's dashboard suggests. `studio/` already exists, and that command would scaffold a second one.

### 3.3 Install and log in

```powershell
npm install                 # website (root)
cd studio
npm install                 # Studio
npx sanity login            # opens a browser; use the account that owns the project
```

`sanity login` is needed for the Studio CLI (seed, backup, deploy, schema commands). It stores a session on your machine, so no token goes in any file.

### 3.4 Check it works

```powershell
cd studio; npm run dev      # Studio at http://localhost:3333
# in a second terminal, at the root:
npm run dev                 # site at http://localhost:3000
```

Open `/resources`, `/blog`, any post (`/<slug>`), and `/customer-case-studies`.

---

## 4. Everyday commands

Studio commands run inside `studio/`:

| Command | What it does |
|---|---|
| `npm run dev` | Studio locally at http://localhost:3333. Hot-reloads schema changes. |
| `npm run typecheck` | Type-checks schemas and scripts. |
| `npm run build` | Builds the Studio (a check; you rarely need it). |
| `npm run deploy` | Publishes the Studio to `<name>.sanity.studio`. **Needed after every schema change** for the hosted Studio to see it. |
| `npm run seed` | Creates the dummy customer stories that don't exist yet. Safe to re-run; keeps Studio edits. `npm run seed -- --blog` adds dummy blog content, but is refused when the dataset has real blog content. |
| `npm run seed:replace` | Overwrites dummy documents with the versions in code (loses Studio edits to them). |
| `npm run seed:remove` | Deletes every document whose ID starts with `dummy-`, drafts included. **Can't be undone.** |
| `npm run migrate:wp -- --slug <slug> --dry-run` | Copies WordPress posts into Sanity. Flags and steps: [`blog-migration-and-writing.md`](blog-migration-and-writing.md). |
| `npm run backup` | Exports the whole dataset to `studio/backups/production.tar.gz` (overwrites the previous file). |

At the root: `npm run dev`, `npm run build`, `npx tsc --noEmit`, `npx eslint src`.

Useful Sanity CLI commands (inside `studio/`):

```powershell
npx sanity debug                                       # who's logged in, which project
npx sanity documents query '*[_type == "post"][0...3]{title}'   # run a GROQ query
npx sanity dataset import backups/production.tar.gz production --replace   # restore a backup
```

The **Vision** tab in the Studio is a GROQ playground: the fastest way to try a query before putting it in code.

---

## 5. Key concepts

### Document

One piece of content, stored as JSON in the Content Lake. Every document has:

- `_id`: unique ID (ours look like `dummy-post-static-rates`; ones made in the Studio get random IDs)
- `_type`: which schema it follows (`post`, `caseStudy`, `category`, `author`)
- `_createdAt`, `_updatedAt`, `_rev`: set by Sanity

### Schema

**A schema is the definition of a content type: which fields it has, their types, labels, help text and validation rules.** In this project, schemas are TypeScript files in `studio/schemaTypes/`, written with `defineType` and `defineField`:

```ts
defineType({
  name: "category",          // the _type stored on documents. Never rename once content exists.
  title: "Category",         // label in the Studio
  type: "document",          // "document" = its own list in the Studio; "object" = only used inside other types
  fields: [
    defineField({
      name: "title",          // the key in the stored JSON. Never rename once content exists.
      type: "string",
      description: "Help text shown under the field in the Studio",
      validation: (rule) => rule.required().max(40),
    }),
  ],
});
```

What the schema does **and doesn't** do:

| The schema controls | The schema does **not** control |
|---|---|
| Which fields the Studio shows and how (labels, groups, help text, input type) | What's stored. The Content Lake keeps whatever JSON was saved, even if a field is removed later. |
| Validation: an editor can't publish while a rule fails | What the website shows. That's decided by GROQ queries and React components in `src/`. |
| The preview shown in Studio lists | Existing documents. Changing a rule doesn't fix or flag old content until someone opens it. |

So a field shows up on the website only when three things line up: **schema** (editors can fill it in), **query** (the site asks for it) and **component** (the site renders it). See [7.2](#72-recipe-add-a-field-that-shows-on-the-site).

### Common field types

| Type | Used for | Example here |
|---|---|---|
| `string` | One line of text | `post.title` |
| `text` | Plain multi-line text | `post.excerpt`, `caseStudy.summary` |
| `slug` | URL-safe ID generated from another field | `post.slug` → `/<slug>` |
| `datetime` | Date and time (stored as ISO string) | `publishedAt` |
| `boolean` | On/off | `post.featured` |
| `image` | Image upload with crop/hotspot and extra fields | `coverImage` (+ `alt`) |
| `reference` | Link to another document | `post.category` → a `category` |
| `array` | A list of anything | `caseStudy.stats`, `caseStudy.products` |
| `object` | A group of fields inside a document | `seo` |
| `blockContent` (ours) | Rich text (Portable Text), see below | `post.body`, `caseStudy.body` |

### References

A reference stores only the other document's ID: `{ "_type": "reference", "_ref": "dummy-category-marketing" }`. GROQ follows it with `->`: `category->title`. Sanity won't let you delete a document that's still referenced (for example, a category that posts use).

### Portable Text (rich text)

Article bodies are stored as **Portable Text**: an array of blocks (paragraphs, headings, lists, images) as JSON, not HTML. Editors pick from the options defined in `studio/schemaTypes/blockContent.ts`. The website turns them into HTML in `src/components/reusable/PortableTextBody.tsx`, which is where all body styling lives. A block type the website has no renderer for is simply not shown.

### Drafts and published

- Editing in the Studio creates a **draft** (stored with ID `drafts.<id>`). Pressing **Publish** copies it to the published document.
- The website reads only **published** content (`perspective: "published"` in `client.ts`), so drafts are never visible to visitors.
- **Unpublish** removes the published version; the page then 404s and disappears from lists.

### GROQ

Sanity's query language. A query has a filter, an optional order/slice, and a projection (the shape you get back):

```groq
*[_type == "post" && defined(slug.current)]          // filter: all posts with a slug
  | order(publishedAt desc)[0...12]                   // newest first, first 12
  { title, "slug": slug.current, "category": category->title }   // projection
```

All our queries are in `src/lib/sanity/queries.ts`. Projections reshape documents into the app's TypeScript types, so components never deal with raw Sanity fields like `slug.current` or `_ref`.

### API version

Sanity changes API behaviour by date. We pin `apiVersion = "2026-10-01"` in **both** `studio/env.ts` and `src/lib/sanity/client.ts`. Keep them the same; bump both on purpose, and test after.

---

## 6. The schemas in this project

Files in `studio/schemaTypes/`, registered in `index.ts`.

### `post` (Blog post), `post.ts`

Tabs in the Studio: **Content**, **Card & cover**, **SEO**.

| Field | Type | Required | Notes |
|---|---|---|---|
| `title` | string | ✓ | max 120 |
| `slug` | slug | ✓ | `/<slug>` (site root, same URLs as the old WordPress site), generated from title. Slugs that are site pages are blocked (`schemaTypes/reservedSlugs.ts`). Don't change after publishing. |
| `excerpt` | text | ✓ | max 220. Card text and default Google description. |
| `category` | reference → category | ✓ | |
| `author` | reference → author | | |
| `publishedAt` | datetime | ✓ | Sets the order (newest first). |
| `body` | blockContent | | The article. |
| `featured` | boolean | | Newest 3 featured posts show in the Featured block on `/resources`. |
| `coverLabel` | string | | Short word on the coloured cover when there's no image. |
| `coverTone` | `orange` / `peach` | | Cover colour. |
| `coverImage` | image + `alt` | | Replaces the coloured cover. Alt text required when set. |
| `seo` | seo object | | Optional Google title/description overrides. |

A post only appears on the site when it has a **slug, category and published date**.

### `caseStudy` (Customer story), `caseStudy.ts`

Tabs: **Card**, **Full story**, **SEO**. Each field maps to a part of the story card on `/customer-case-studies`.

| Field | Type | Required | Shown as |
|---|---|---|---|
| `hotelName` | string | ✓ | Studio list title, image alt fallback |
| `title` | string | ✓ | Headline on the cover (max 110) |
| `slug` | slug | ✓ | `/customer-case-studies/<slug>`, generated from hotel name. `page` is blocked. |
| `hotelType` | string | | Orange line above the headline: **hotelType · location · propertySize** |
| `location` | string | ✓ | That line, plus the pill in the cover's top right |
| `propertySize` | string | | That line ("80+ keys") |
| `coverImage` | image + `alt` | | Cover photo; without one a grey-to-dark gradient shows |
| `stats` | array of {value, accent, label} | ✓, **exactly 3** | The row of three numbers. `accent` is the orange tail ("Cr", "%", "+") |
| `summaryHeading` | string | ✓ | "Starting from zero" |
| `summary` | text | ✓ | Card paragraph; also the default Google description |
| `products` | array of strings, fixed list | ✓ | Product chips. The list is `PRODUCTS` at the top of `caseStudy.ts`. |
| `ctaText` | string | ✓ | Text in the dark "Get a Demo" box |
| `publishedAt` | datetime | ✓ | Sets the order (newest first) |
| `body` | blockContent | | The full story |
| `seo` | seo object | | Optional overrides |

### Supporting types

| Type | File | Fields |
|---|---|---|
| `category` (document) | `category.ts` | `title`, `slug`. Only categories with posts get a tab and an archive page. |
| `author` (document) | `author.ts` | `name`, `role` |
| `seo` (object) | `seo.ts` | `title` (warn > 60 chars), `description` (warn > 160) |
| `blockContent` (array) | `blockContent.ts` | Styles: normal, h2, h3, quote. Lists: bullet, numbered. Marks: bold, italic, link. Images with required alt + optional caption. |

---

## 7. Changing a schema

### 7.1 Before any change

1. **Back up:** `cd studio && npm run backup`.
2. **Check whether the field already holds content.** In Vision: `count(*[_type == "post" && defined(fieldName)])`.
3. Decide which kind of change it is:

| Change | Risk | What happens to existing content |
|---|---|---|
| Add an optional field | Safe | Nothing. Old documents just don't have it. |
| Add a **required** field | Low | Old documents stay published but can't be re-published until filled in. |
| Change label, help text, group, order | Safe | Nothing (stored data uses `name`, not `title`). |
| Tighten validation (e.g. shorter max) | Low | Old content isn't changed; editors see errors the next time they open it. |
| Add an option to a list (e.g. a product) | Safe | Nothing. |
| Remove an option from a list | Medium | Documents using it keep the value; the Studio flags it as invalid. |
| **Rename a field** (`name`) | **High** | Old data stays under the old name, and the Studio shows it as an "Unknown field". Needs a migration. |
| **Remove a field** | **High** | Data stays in the Lake but becomes invisible in the Studio. The site breaks if a query still uses it. |
| **Change a field's type** | **High** | Old values don't match; the Studio shows errors. Needs a migration. |
| Rename a document type (`name`) | **Very high** | Every existing document is orphaned. Avoid; create a new type and migrate. |

### 7.2 Recipe: add a field that shows on the site

Example: add a "reading time" to blog posts.

1. **Schema:** add the field in `studio/schemaTypes/post.ts`:
   ```ts
   defineField({
     name: "readingTime",
     title: "Reading time (minutes)",
     type: "number",
     group: "card",
     validation: (rule) => rule.min(1).max(60).integer(),
   }),
   ```
2. **Check:** `cd studio && npm run typecheck`, then `npm run dev`. The field appears in the Studio at once. Fill it in on a post and publish.
3. **Query:** add it to the projection in `src/lib/sanity/queries.ts` (here `POST_CARD_FIELDS`, so cards and articles both get it):
   ```groq
   readingTime,
   ```
4. **Type:** add it to the matching type in `src/lib/content/types.ts`. Optional Sanity fields come back as `null`, not `undefined`:
   ```ts
   readingTime?: number | null;
   ```
5. **Component:** render it, e.g. in `PostMeta` in `src/components/reusable/PostCard.tsx`. Handle the `null` case.
6. **Verify:** `npx tsc --noEmit` and `npx eslint src` at the root; check the page on `npm run dev`.
7. **Deploy:** `cd studio && npm run deploy` so the hosted Studio gets the field; deploy the website as usual.

If you skip step 3, editors can fill the field in but the site never shows it. If you skip step 1, the query returns `null`.

### 7.3 Recipe: rename or remove a field safely

Never just delete or rename a field that holds live content.

**To remove a field:**

1. Remove it from every query in `src/lib/sanity/queries.ts`, plus its type and component. Deploy the website.
2. Hide it in the Studio instead of deleting it:
   ```ts
   defineField({ name: "oldField", type: "string", hidden: true, deprecated: { reason: "No longer used on the site" } }),
   ```
3. Later, once nothing uses it, delete the definition (the data can stay; it's harmless), or clear the data with a migration.

**To rename a field** (e.g. `coverLabel` → `coverWord`):

1. Add the new field alongside the old one.
2. Copy the data with a migration:
   ```powershell
   cd studio
   npx sanity migrations create "copy coverLabel to coverWord"
   ```
   Edit the generated file in `studio/migrations/`, then run it. It runs as a **dry run** by default; check the output, then run for real:
   ```powershell
   npx sanity migrations run copy-cover-label-to-cover-word            # dry run
   npx sanity migrations run copy-cover-label-to-cover-word --no-dry-run
   ```
3. Switch queries, types and components to the new field; deploy the website.
4. Deprecate and hide the old field (as above).

### 7.4 Recipe: add a new document type

Example: an `event` type.

1. Create `studio/schemaTypes/event.ts` (copy the shape of `category.ts` or `post.ts`).
2. Register it in `studio/schemaTypes/index.ts` (documents first, then object types).
3. Website: add queries to `queries.ts`, types to `types.ts`, a data file like `src/lib/content/events.ts` (server-only, wrapped in `cache()`, calling `sanityFetch`), then the page under `src/app/...`.
4. If its slug lives under a route with fixed segments (like `/blog/page/...`), block those words in the slug validation, as `post.ts` and `caseStudy.ts` do.
5. Optional: add dummy content in `studio/seed/` with IDs starting `dummy-`, and load it in `scripts/seed-dummy-content.ts`.

### 7.5 Recipe: add a rich-text block (e.g. video embed, table)

Needs **both** sides, or the block is silently skipped on the site:

1. `studio/schemaTypes/blockContent.ts`: add the block (e.g. `defineArrayMember({ type: "object", name: "videoEmbed", fields: [...] })`).
2. `src/lib/content/types.ts`: add its type to `ArticleBody`.
3. `src/components/reusable/PortableTextBody.tsx`: add a renderer under `types`.
4. If it needs resolved data (like image URLs), extend `BODY_FIELDS` in `queries.ts`.

### 7.6 Small, common changes

| Task | Where |
|---|---|
| Add a product chip option for customer stories | `PRODUCTS` at the top of `studio/schemaTypes/caseStudy.ts`. No website change. Redeploy the Studio. |
| Add a cover colour | `coverTone` options in `post.ts` **and** `TONES` in `src/components/reusable/PostCard.tsx` **and** `CoverTone` in `types.ts` |
| Change posts per page | `POSTS_PER_PAGE` in `src/lib/content/posts.ts` (keep it a multiple of 3) |
| Change stories per page | `CASE_STUDIES_PER_PAGE` in `src/lib/content/caseStudies.ts` |
| Change how many posts the `/resources` teaser shows | `BLOG_TEASER_SIZE` in `src/app/resources/data.ts` |
| Change how often the site refreshes | `REVALIDATE_SECONDS` in `src/lib/sanity/client.ts` (lower = more Sanity API requests) |

### 7.7 After any schema change: checklist

- [ ] Backup taken before the change
- [ ] `npm run typecheck` in `studio/`
- [ ] Studio opens locally, and existing documents show no unexpected "Unknown field" warnings
- [ ] Queries, types and components updated (if the site uses the field)
- [ ] `npx tsc --noEmit` and `npx eslint src` at the root
- [ ] Pages checked on `npm run dev`
- [ ] `npm run deploy` in `studio/` so editors get the change
- [ ] This document updated (section 6)

---

## 8. How the website reads content

### Files

| File | Role |
|---|---|
| `src/lib/sanity/client.ts` | `sanityFetch()`: the only place that talks to Sanity. Server-only, published content only, Sanity CDN, cached by Next for 60 s. Throws if env vars are missing. Sanity errors are rethrown, never turned into 404s. |
| `src/lib/sanity/queries.ts` | Every GROQ query, written with `defineQuery`. Shared projections: `POST_CARD_FIELDS`, `BODY_FIELDS`, `CASE_STUDY_CARD_FIELDS`. |
| `src/lib/content/types.ts` | TypeScript types the queries return (`Post`, `PostDetail`, `CaseStudy`, `Paged<T>`, …). Hand-written; keep them in step with the projections. |
| `src/lib/content/posts.ts` | Blog data: `getPosts`, `getPostPage`, `searchPosts`, `getPost`, `getCategoriesWithCounts`, `getFeaturedPosts`, … (server-only, wrapped in React `cache()`). |
| `src/lib/content/caseStudies.ts` | Customer story data: `getCaseStudyPage`, `getCaseStudy`, `getCaseStudySlugs`. |
| `src/lib/content/format.ts` | URL builders (`postHref`, `blogPageHref`, `blogSearchHref`, `caseStudyHref`, `caseStudiesPageHref`) and `formatPostDate`. Safe in client components. |
| `src/components/reusable/PortableTextBody.tsx` | Renders article bodies; all body styling lives here. |
| `src/components/reusable/Pagination.tsx` | Shared pagination bar plus `parsePageParam`. |
| `next.config.ts` | Allows images from `cdn.sanity.io`. |

**Rule:** components call functions in `src/lib/content/`, never Sanity directly.

### When do edits appear on the site?

- **Edit to an existing post or story:** within about **60 seconds** of publishing (`REVALIDATE_SECONDS`), plus up to a few seconds for Sanity's CDN.
- **New post or story:** its page builds on its first visit, and it appears in lists within ~60 s.
- **Unpublished or deleted:** gone from lists within ~60 s; its page then returns 404.
- For instant updates, add an on-demand revalidation webhook (open item).

### Build behaviour

`npm run build` fetches from Sanity to pre-build every article, story, category and list page. If the env vars are missing or Sanity is unreachable, **the build fails**. That's intended, so a broken deploy never goes live with empty pages.

---

## 9. Pages, pagination and search

All list pages use real URLs with plain links, so search engines can crawl every page, and they're built ahead of time.

### Blog (`src/app/blog/`)

| URL | Page |
|---|---|
| `/blog` | All articles, 12 per page, newest first, with category tabs (with counts) and a search box |
| `/blog/page/N` | Later pages |
| `/blog/category/<slug>` and `/blog/category/<slug>/page/N` | One category (only categories that have posts) |
| `/blog/search?q=…&page=N` | Search, rendered per request, hidden from Google (`noindex, follow`) |
| `/<slug>` (route `src/app/[slug]/`) | Article (`ArticleDetail`), with "Keep reading" posts from the same category. At the root so old WordPress URLs keep working; `/blog/<slug>` redirects here |

- `/page/1` redirects (308) to the URL without it. Pages past the end, unknown categories and `02`-style numbers return 404.
- Search covers the title, excerpt, category name and body text. Every word must match, as a prefix ("commiss" finds "commission"). Best matches come first. Input is capped at 8 words and 80 characters.
- Shared layout: `BlogArchive.tsx`; route logic: `archive.tsx`.

### `/resources`

- **Featured:** the newest 3 posts with `featured` on, topped up with the newest others.
- **Latest from the blog:** a teaser of the newest 9 posts per category tab. Only those posts are sent to the browser, so the page stays light as the archive grows. "View all articles" links to `/blog` or the selected tab's category page.
- The hero search box opens `/blog/search`.

### Customer stories (`src/app/customer-case-studies/`)

| URL | Page |
|---|---|
| `/customer-case-studies` | Landing page; the stories section (page 1, 3 stories) sits after Government partners, at `#stories` |
| `/customer-case-studies/page/N` | Later pages: short header, stories, pagination, CTA |
| `/customer-case-studies/<slug>` | Full story: cover, stats, summary and body, sticky products and demo box |

"Story 01, 02…" numbering continues across pages and follows the newest-first order, so it shifts when a new story is published. Share the full-story URL, not the number.

---

## 10. Dummy content

For development and client demos. Code: `studio/seed/dummy-content.ts` (posts, categories, author) and `studio/seed/dummy-case-studies.ts` (stories). Loader: `studio/scripts/seed-dummy-content.ts`.

- **13 posts, 4 categories, 1 author, 8 customer stories.**
- **2026-12-20: the dummy blog posts, categories and author were deleted** (the dummy "Marketing" category clashed with the real one from WordPress). Only the 8 dummy customer stories are left. `npm run seed` now seeds customer stories only, and dummy blog content (`--blog`) is refused while real blog content exists.
- `seed:remove` used `path("dummy-**")`, which matched nothing on API version 2026-10-01, so it deleted nothing. It now uses `string::startsWith(_id, "dummy-")`.
- Stories 1–3 (Ramayana, Himalayan Splendour, Holiday Resorts Puri) use the design's card copy; their **full-story text is placeholder**. Stories 4–8 are **fictional hotels**, there only so pagination has pages.
- **Every dummy ID starts with `dummy-`.** `npm run seed:remove` deletes all of them, including drafts, in one transaction.

**Before launch**

1. `npm run backup`
2. If any dummy document was turned into real content (e.g. stories 1–3), **recreate it as a new document in the Studio first**. Otherwise `seed:remove` deletes it.
3. `npm run seed:remove`

---

## 11. For editors

Share this section with the writer and approver.

- **Studio:** `<name>.sanity.studio` once deployed. Log in with the account you were invited with.
- **Blog post:** "Blog post" → new. Fill in title, excerpt, category and published date (required), then the body. The slug is generated from the title. **Don't change a slug after publishing**, because it changes the page's address and breaks links to it.
- **Customer story:** "Customer story" → new. The **Card** tab is everything on the list card (exactly 3 result numbers, at least 1 product). The **Full story** tab is the detail page.
- **Images:** always fill in **Alt text** (a short description for screen readers and Google). Use wide images, at least 1600 px across for covers. Set the hotspot so cropping keeps the important part.
- **Publish:** changes are drafts until you press **Publish**. The site updates within about a minute.
- **Red errors** block publishing (e.g. a missing required field). **Yellow warnings** (e.g. an SEO title over 60 characters) don't.
- **SEO tab:** optional. Leave it empty to use the title and excerpt/summary.
- **Featured** (posts): turns on the Featured block on `/resources`, which shows the newest 3 featured posts.

---

## 12. Deploying, hosting and rollback

### Studio

```powershell
cd studio
npm run deploy      # first time: pick a hostname, e.g. bookingjini → bookingjini.sanity.studio
```

Redeploy after every schema change. **Rollback:** check out the previous schema code and run `npm run deploy` again. Content isn't affected by Studio deploys.

### Website

- Host env vars: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET=production`.
- The build needs to reach Sanity (`api.sanity.io` and `apicdn.sanity.io`) over HTTPS.
- **Rollback:** redeploy the previous build. Content changes in Sanity are separate and don't roll back with it.

### Content backup and restore

- Free and Growth plans have **no managed backups**. Run `npm run backup` before schema changes, migrations, bulk deletes and launch. Scheduling it is an open item.
- `npm run backup` overwrites `studio/backups/production.tar.gz`; copy it elsewhere to keep older backups.
- Restore: `npx sanity dataset import backups/production.tar.gz production --replace`. This overwrites documents with the same IDs.
- Document history: each document's history in the Studio (top-right menu → Review changes) can restore earlier versions of that one document.

### Cost notes

- The website uses the Sanity **CDN** and a 60 s cache, so a page view usually triggers no Sanity request. Lowering `REVALIDATE_SECONDS` or switching off the CDN increases API usage.
- Search requests aren't cached per query; fine at marketing-site traffic, but watch API usage in sanity.io/manage if traffic grows.
- Plan quotas (API requests, bandwidth, documents, seats) are listed on sanity.io/manage → Usage.

---

## 13. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `node is not recognized` | VS Code started before Node was installed | Restart VS Code, or `$env:Path = "C:\nvm4w\nodejs;" + $env:Path` |
| Studio says Node version too old | Node < 22.12 | `nvm use 22` (or install it), then check `node -v` |
| `Cannot find native binding … @rolldown/binding-win32-x64-msvc` | `studio/node_modules` installed under an older Node, or npm skipped an optional package | In `studio/`: delete `node_modules`, then `npm install`. If it persists, also delete `package-lock.json` and reinstall. |
| `npx sanity debug` shows "Not logged in" | No CLI session | `npx sanity login` |
| Build fails: "Sanity is not configured" | Env vars missing | Add them to `.env.local` locally, or to the host's env vars |
| Edit doesn't appear on the site | Not published, or cache | Check it's **published**; wait ~60 s; refresh |
| New post 404s | No slug, category or date; or not published | Fill in the required fields and publish |
| Post missing from a category page | Category has no posts, or the post has no category | Check the post's category |
| "Unknown field" in the Studio | Data exists for a field the schema no longer defines (renamed or removed) | Re-add the field as deprecated + hidden, or migrate the data ([7.3](#73-recipe-rename-or-remove-a-field-safely)) |
| Can't delete a category or author | Other documents reference it | Change or remove those references first |
| New body block doesn't show on the site | No renderer | Add it to `PortableTextBody.tsx` ([7.5](#75-recipe-add-a-rich-text-block-eg-video-embed-table)) |
| Image doesn't load | Host not allowed | `cdn.sanity.io` must be in `next.config.ts` `images.remotePatterns` (it is) |
| "Another next dev server is already running" | A dev server is already on port 3000 | Use that one, or stop it first |
| "Update available 6.x → 7.0.0" banner | A new major Sanity version | Ignore for now; upgrade as its own task after launch |

---

## 14. Decisions, open items and rules

### Deliberate deviations from the original brief

- **`@sanity/client` instead of `next-sanity`:** `next-sanity` pulls the whole `sanity` Studio package into the website. Consequence: no live preview / `defineLive` (not in the estimate anyway).
- **No TypeGen yet:** result types are hand-written in `types.ts` and kept in step with the GROQ projections.
- **Pagination uses `/page/N` path segments**, not `?page=N`. Path segments can be pre-built and cached; query strings would make every list page render per request. It also matches typical WordPress URLs.

### Open items

- `sitemap.ts` (posts, categories, customer stories) and `metadataBase` in the root layout, so canonical and Open Graph URLs are absolute. Needs the production domain.
- Point the `/resources` "Customer stories" cards (`STORIES` in `src/app/resources/data.ts`) at `/customer-case-studies/<slug>`.
- The home page's "Read how they did it" button links to `/customer`, which doesn't exist.
- Real cover photos and full-story copy for customer stories 1–3.
- Video embed and table blocks in the article body (~0.5 day in the estimate).
- On-demand revalidation webhook (instant updates instead of the 60 s refresh).
- TypeGen.
- Scheduled backups (cron or GitHub Action running `sanity dataset export`).
- WordPress migration: the script is done and 2 of 95 posts are migrated (see [`blog-migration-and-writing.md`](blog-migration-and-writing.md)). Posts keep their WordPress URLs (`/<slug>`); 301s for old product, category and author URLs are in `next.config.ts`. Still to do: migrate the other posts before the domain switch.
- Newsletter form on `/resources` doesn't send anywhere yet (`subscribe()` in `Newsletter.tsx` is the one place to wire a provider).
- Placeholder content still on `/resources`: subscriber count `[X,XXX]`, Revenue Series week 1/3/4 titles, guide download links, help-centre links.

### Rules to keep

- Never delete or rename a schema field (or type) that holds live content: deprecate and hide it, migrate, then remove.
- Run `npm run backup` before schema changes, migrations and bulk deletes.
- Keep `apiVersion` the same in `studio/env.ts` and `src/lib/sanity/client.ts`.
- Adding a body block type needs a schema change in `blockContent.ts` **and** a renderer in `PortableTextBody.tsx`.
- Every new field the site shows needs all four: schema, query, type and component.
- Components read content through `src/lib/content/`, never Sanity directly.
- Never put a token in a `NEXT_PUBLIC_` variable, and never commit env files.
- Dummy content IDs always start with `dummy-`.
