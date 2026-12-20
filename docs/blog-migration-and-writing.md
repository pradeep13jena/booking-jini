# Blog: migrating from WordPress, and writing new posts

Two guides in one file:

1. [Migrating posts from WordPress](#part-1-migrating-posts-from-wordpress), for developers
2. [Writing a new blog post](#part-2-writing-a-new-blog-post), for writers and editors

Background on Sanity in this project: [`docs/sanity.md`](sanity.md).

Last updated 2026-12-20.

---

## Part 1: Migrating posts from WordPress

The old site's posts are read from the public WordPress API (`https://bookingjini.com/wp-json/wp/v2/posts`, 95 published posts) and copied into Sanity by one script.

**Script:** `studio/scripts/migrate-wordpress.ts`, with the HTML converter in `studio/scripts/lib/wordpress-html.ts`.

### Status

| | |
|---|---|
| Migrated | 2 of 95: `hotel-pricing-strategy-dynamic-pricing`, `how-do-i-increase-direct-bookings-for-my-hotel` (published 2026-12-20) |
| Tested | Dry run of all 95 posts: 95 converted, 0 failed. All body text came through in every post. |
| Dummy content | The dummy **blog** posts, categories and author were deleted on 2026-12-20, because the dummy "Marketing" category clashed with the real one. The 8 dummy customer stories are still there. |

### 1. Before you start (one time)

```powershell
cd studio
npm install
npx sanity login        # the account that owns the Sanity project
```

That's all. The script uses your login, so it needs **no API token** and nothing goes in `.env`.

### 2. The commands

Run everything inside `studio/`. Everything after `--` goes to the script.

| Command | What it does |
|---|---|
| `npm run migrate:wp -- --slug <slug> --dry-run` | **Preview only.** Uploads nothing and writes nothing to Sanity. Saves the converted post to `studio/migration-output/<slug>.json`. |
| `npm run migrate:wp -- --slug <slug>` | Imports as a **draft**. The website doesn't show drafts. Check it in Studio, then press Publish. |
| `npm run migrate:wp -- --slug <slug> --publish` | Imports and **publishes**. It's live within about 60 seconds. |
| `npm run migrate:wp -- --slug a,b,c` | Several posts at once (comma-separated, no spaces). |
| `npm run migrate:wp -- --all --dry-run` | Preview every WordPress post. |
| `npm run migrate:wp -- --all` | Import every post (as drafts). Add `--publish` to publish them. |
| `--replace` (add to any of the above) | Overwrite posts that were already migrated. Without it, they are **skipped**, so edits made in Studio are never lost by accident. |

The **slug** is the last part of the old URL: `https://bookingjini.com/how-do-i-increase-direct-bookings-for-my-hotel/` → `how-do-i-increase-direct-bookings-for-my-hotel`.

### 3. Step by step (the safe way)

1. **Back up:** `npm run backup` (writes `studio/backups/production.tar.gz`).
2. **Preview:** `npm run migrate:wp -- --slug <slug> --dry-run`
   - Read the `!` warnings it prints (see [What the warnings mean](#6-what-the-warnings-mean)).
   - Optionally open `studio/migration-output/<slug>.json` to see exactly what will be saved.
3. **Import as a draft:** `npm run migrate:wp -- --slug <slug>`
4. **Check it in Studio** (`npm run dev` in `studio/`, then http://localhost:3333 → Blog post):
   - Cover image and alt text (**Card & cover** tab)
   - Body images: replace any alt text that just repeats the title
   - Category and author
5. **Publish** in Studio. Open `/blog/<slug>` on the site after about a minute.

If you're confident (for example the dry run printed no warnings), steps 3–5 can be one command with `--publish`.

### 4. What the script does

For each post:

| WordPress | Sanity `post` field | Notes |
|---|---|---|
| Title | `title` | HTML entities decoded (`&#8217;` → `’`) |
| Slug | `slug` | **Kept the same**, so the new URL is `/blog/<same-slug>` |
| Excerpt | `excerpt` | Tags stripped, trailing `[…]` removed, cut to 220 characters (schema limit) |
| Category | `category` | Created as `wp-category-<id>`. If a real category with the same slug already exists, it is reused. |
| "Featured" category | `featured: true` | It's a flag, not a topic. A post that has *only* "Featured" goes into "Marketing" (WordPress's default category). |
| Author | `author` | Created as `wp-author-<id>`, name only. Add the role in Studio. |
| Date (GMT) | `publishedAt` | |
| Featured image | `coverImage` | Taken from Yoast's `og:image`. If there's no featured image, a hero image in the first 3 body blocks becomes the cover instead, and is removed from the body so it doesn't show twice. |
| No image at all | `coverLabel` | The category name (max 16 characters), shown on the coloured card cover |
| Yoast SEO title / description | `seo.title` / `seo.description` | " - Bookingjini" suffix removed. Left empty if it's the same as the title. |
| Content (HTML) | `body` (Portable Text) | See below |

**How the body is converted:**

- h1 → Heading (h2), h2 → Heading, h3–h6 → Subheading (h3). The schema only has these two levels.
- Paragraphs, bold, italic, bullet and numbered lists, and quotes are kept.
- Links are kept. Links to other old blog posts (`bookingjini.com/<post-slug>/`) are rewritten to `/blog/<post-slug>`. Other links stay unchanged. `javascript:` and similar links are dropped, but their text is kept.
- Images: the largest size WordPress has is downloaded and uploaded to Sanity. Images inside paragraphs or links become their own image blocks. Missing alt text falls back to the post title (alt is required by the schema).
- Removed: empty paragraphs, `<style>`/`<script>`, iframes, buttons and forms. Underline and highlight formatting is dropped, but the text stays.

**Document IDs:** posts are `wp-post-<WordPress ID>` (drafts: `drafts.wp-post-<id>`). Every document the script creates starts with `wp-`, so they're easy to find in Vision:

```groq
*[_id match "wp-*" || _id match "drafts.wp-*"]{_id, _type, title, name}
```

**Safety built in:**

- Already-migrated posts are skipped unless you pass `--replace`.
- It refuses to create a post whose slug another post already uses.
- It refuses to use a dummy category (`dummy-…`), because that would block deleting dummy content later.
- Categories and authors are created once and never overwritten, so renames made in Studio stay.
- Images are uploaded once. A re-run finds them by their WordPress URL.
- One post failing (for example a broken image) doesn't stop the others. Failed images are skipped with a warning, and the post is still saved.
- The output is checked against the real schema (`schemaTypes/`), so it can't contain block types the site can't render.

### 5. Undo / rollback

- **One post:** delete it in Studio (or unpublish it to hide it from the site).
- **Everything the script created:** in Studio → Vision, run the `wp-*` query above to check the list, then delete those documents. Uploaded images stay in the media library. They don't show anywhere and are harmless.
- **Full restore:** `npx sanity dataset import backups/production.tar.gz production --replace` (inside `studio/`). This overwrites documents with the same IDs, so make sure the backup is the one from before the migration.

### 6. What the warnings mean

| Warning | What to do |
|---|---|
| `N image(s) had no alt text in WordPress; used the post title` | In Studio, give each image a short description. **Most common warning.** |
| `No topic category in WordPress; put in "Marketing"` | Check the category in Studio. Happens for the 3 posts that were only in "Featured". |
| `N body image(s) could not be copied` | The image URL on WordPress is broken or timed out. Re-run with `--replace`, or add the image in Studio. |
| `Dropped N unsupported link(s)` | Links with odd schemes were removed. The text is still there. Re-add the link in Studio if it mattered. |
| `Category slug "…" is used by dummy content` | Dummy blog content is back (someone ran `npm run seed`). Remove it first: see [Things to know](#7-things-to-know-before-migrating-the-rest). |
| `Slug "…" is already used by …` | A different post already has this slug. Rename or delete one of them in Studio. |
| `already in Sanity … Use --replace to overwrite` | Not an error. The post was migrated before. `--replace` overwrites it, **including any edits made in Studio**. |

### 7. Things to know before migrating the rest

1. **Redirects (important for SEO).** Old post URLs are `bookingjini.com/<slug>/`, new ones are `bookingjini.com/blog/<slug>`. When the domain switches to the new site, every old URL needs a **301 redirect**, or Google rankings and inbound links are lost. This isn't done yet. Add the redirects in `next.config.ts` (`redirects()`), one per migrated slug, before go-live.
2. **Links to old product pages.** Posts link to old WordPress pages such as `/booking-engine/` (20 links), `/channel-manager/` (12), `/get-started/` (11), `/bookingjini-host/` (3) and `/jini-assist/` (1). They are kept as full `https://bookingjini.com/...` links. After the domain switch they'll 404 unless those paths exist or redirect on the new site, so cover them in the same redirect list.
3. **Links between posts** become `/blog/<slug>`. They work once the linked post is migrated too.
4. **Review by hand: `what-is-hotel-revenue-management`.** It has a whole styled HTML page pasted into WordPress. The text converts, but the layout (cards, "next in series" box) is lost, and a stray `?` from a broken arrow character ends up in the text. Read it in Studio before publishing.
5. **Don't run `npm run seed` any more.** It would recreate the dummy blog categories, whose slugs (`marketing`, `revenue-quick-tips`) clash with the real ones. If it happens anyway, back up, then delete the dummy blog documents (`dummy-post-*`, `dummy-category-*`, `dummy-author-*`) in Studio.
6. **Authors** are imported by WordPress display name. Some are usernames (`ankunaik`, `shitanshu`, `sibarammuduli`). Fix the names and add roles in Studio. You only need to do this once per author.
7. **Cost:** the whole migration is about 95 posts and about 65 images, which is well inside Sanity's free-tier limits.

### 8. Suggested order for the remaining 93

```powershell
cd studio
npm run backup
npm run migrate:wp -- --all --dry-run      # read the warnings
npm run migrate:wp -- --all                # all as drafts (the 2 already done are skipped)
```

Then check the drafts in Studio, in batches, and publish them. Add the 301 redirects before the domain switch.

---

## Part 2: Writing a new blog post

For writers and editors. No code needed: everything happens in **Sanity Studio**.

### 1. Open Studio

- Hosted: `<name>.sanity.studio` (once deployed), logged in with the account you were invited with.
- Or locally: `cd studio`, then `npm run dev`, then open http://localhost:3333.

### 2. Create the post

Left menu → **Blog post** → the **+** (create) button.

The post has three tabs.

#### Content tab

| Field | Required | Tips |
|---|---|---|
| **Title** | Yes | Max 120 characters. Clear beats clever. |
| **Slug** | Yes | Click **Generate** to make it from the title. It's the address: `/blog/<slug>`. **Never change it after publishing**, because that breaks every link to the post. Can't be `page`, `category` or `search`. |
| **Excerpt** | Yes | 1–2 sentences, max 220 characters. Shown on cards and under the title. |
| **Category** | Yes | Pick one. To add a new category: left menu → Category → +. |
| **Author** | No | Pick one, or add a new author under Author. |
| **Published date** | Yes | Defaults to now. Posts are sorted by this date, newest first. |
| **Body** | No (but write one!) | The article. See below. |

#### Writing the body

The toolbar offers exactly what the site can display:

- **Normal** text, **Heading** (main sections) and **Subheading** (sub-sections). Use Heading for each main section and don't skip straight to Subheading. It helps readers and Google.
- **Quote** for a pull quote.
- **Bullet** and **Numbered** lists.
- **Bold** and *italic*.
- **Link:** select text → link icon → paste the URL. Use `https://…` for other sites, or a site path like `/pricing-page` for pages on this site. Links to other sites open in a new tab automatically.
- **Image:** the image icon in the toolbar → upload. **Alt text is required**: describe what the image shows in one sentence. **Caption** is optional and shows under the image.

Pasting from Google Docs or Word works. Afterwards, check the headings came through as Heading/Subheading and not as bold Normal text.

#### Card & cover tab

| Field | What it does |
|---|---|
| **Cover image** | Optional, but recommended. Shown on the card and at the top of the post. Use a wide image, **at least 1600 px across**. Fill in **Alt text** (required when there's an image). Click the image and set the **hotspot** on the important part, so cropping keeps it. |
| **Cover word** | Only used when there's **no** cover image: a short word (e.g. "OTA") on the coloured card. Max 16 characters. |
| **Cover colour** | Orange or Peach, for the coloured cover. |
| **Featured** | Shows the post in the Featured block on `/resources` (the newest 3 featured posts). |

#### SEO tab (optional)

- **SEO title:** what Google shows. Leave empty to use the title. Aim for 60 characters or fewer.
- **SEO description:** leave empty to use the excerpt. Aim for 160 characters or fewer.

Yellow warnings here are advice. They don't block publishing.

### 3. Publish

- Everything you type is saved automatically as a **draft**. The website doesn't show drafts.
- Press **Publish** (bottom right). The post appears on `/blog`, its category page and search **within about 60 seconds**.
- **Red errors** (such as a missing required field) block publishing: the field is highlighted. **Yellow warnings** don't.

### 4. Editing, unpublishing, deleting

- **Edit a live post:** just edit it. Changes stay a draft until you press **Publish** again, so the live version is untouched while you work.
- **Hide a post:** the **⋯** menu next to Publish → **Unpublish**. It's kept in Studio, but removed from the site.
- **Delete:** the **⋯** menu → **Delete**. Unpublish first if you might want it back.
- **Undo a mistake:** the **⋯** menu (top right of the document) → **Review changes** shows the history, and you can restore an earlier version.

### 5. Checklist before pressing Publish

- [ ] Title, excerpt, category and date are filled in
- [ ] Slug looks right (it's final once published)
- [ ] Every image has meaningful alt text
- [ ] Cover image is set (or a Cover word, if there's no image)
- [ ] Headings are Heading/Subheading, not bold text
- [ ] Links work (click each one in the preview)
- [ ] After publishing: open `/blog/<slug>` on the site and read it once
