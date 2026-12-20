# Project structure

How the Bookingjini marketing site is organised: what lives where, how the pieces fit, and the conventions to follow when you change it.

Sanity (the CMS for the blog and customer stories) has its own guide, [`sanity.md`](sanity.md). The blog migration and the writer's guide are in [`blog-migration-and-writing.md`](blog-migration-and-writing.md). This file is about everything else.

Last updated 2026-12-20.

**Contents**

1. [Tech stack](#1-tech-stack)
2. [Getting started](#2-getting-started)
3. [Top-level folders](#3-top-level-folders)
4. [Pages and URLs (`src/app/`)](#4-pages-and-urls-srcapp)
5. [How a page folder is organised](#5-how-a-page-folder-is-organised)
6. [Shared components (`src/components/`)](#6-shared-components-srccomponents)
7. [Library code (`src/lib/`)](#7-library-code-srclib)
8. [Images and static files](#8-images-and-static-files)
9. [Styling](#9-styling)
10. [Animation](#10-animation)
11. [Forms and API routes](#11-forms-and-api-routes)
12. [Content from Sanity, in one paragraph](#12-content-from-sanity-in-one-paragraph)
13. [Redirects and blog URLs](#13-redirects-and-blog-urls)
14. [Conventions](#14-conventions)
15. [Recipes](#15-recipes)
16. [Checks, build and deploy](#16-checks-build-and-deploy)
17. [Known placeholders and loose ends](#17-known-placeholders-and-loose-ends)

---

## 1. Tech stack

| Area | What | Version |
|---|---|---|
| Framework | Next.js, **App Router**, Turbopack in dev | 16.3 |
| UI | React with the **React Compiler** on (`reactCompiler: true`) | 19.2 |
| Language | TypeScript, strict mode | 5 |
| Styling | Tailwind CSS v4 (CSS-first config in `globals.css`), a few shadcn/ui pieces | 4 |
| Animation | framer-motion | 13 |
| Icons | react-icons (and lucide via shadcn) | |
| CMS | Sanity: Studio in `studio/`, read with `@sanity/client` | 6 |
| Rich text | `@portabletext/react` | |
| Lint | ESLint 9 with `eslint-config-next` | |

Node **22.12 or newer** is required (the Studio needs it; the site works on it too).

---

## 2. Getting started

```powershell
npm install                # website
cd studio; npm install     # Sanity Studio (separate app)
```

Env files (never commit them; `.gitignore` covers `.env*`). Each folder has an `.env.example`:

| File | Keys | Notes |
|---|---|---|
| `.env.local` (root) | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` | Public identifiers, not secrets |
| | `SANITY_API_READ_TOKEN` | Optional, only if the dataset becomes private. **Server-only**: never prefix with `NEXT_PUBLIC_` |
| | `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | reCAPTCHA v2 site key for the contact form (public by design) |
| | `LEADS_WEBHOOK_URL` | Optional override of the datamart lead webhook. Server-only |
| `studio/.env` | `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET` | Studio only |

Run:

```powershell
npm run dev                # site at http://localhost:3000
cd studio; npm run dev     # Studio at http://localhost:3333 (only needed for content work)
```

Root scripts: `dev`, `build`, `start`, `lint`. Studio scripts are listed in [`sanity.md` §4](sanity.md#4-everyday-commands).

---

## 3. Top-level folders

```
booking-jini/
├── src/                  the website
│   ├── app/              routes: one folder per page (App Router)
│   ├── components/       components shared by several pages
│   └── lib/              non-UI code: data access, Sanity client, helpers, redirect map
├── public/               static files (images, logos), grouped by page
├── studio/               Sanity Studio: a separate app with its own package.json
├── docs/                 project documentation (this file, sanity.md, blog guide)
├── next.config.ts        Next.js config: React Compiler, image hosts, redirects
├── eslint.config.mjs     lint rules (ignores studio/, which has its own tooling)
├── components.json       shadcn/ui settings (for `npx shadcn add …`)
├── postcss.config.mjs    Tailwind v4 PostCSS plugin
└── tsconfig.json         TypeScript; `@/*` → `src/*`
```

The `@/` import alias points at `src/`: `import { cn } from "@/lib/utils"`.

`studio/` is deliberately its own project (own `node_modules`, own TypeScript config, excluded from the site's lint). The only code shared between the two is `src/lib/redirects/wordpress.ts`, which the WordPress migration script imports.

---

## 4. Pages and URLs (`src/app/`)

Each folder with a `page.tsx` is a URL. The global frame (navbar, footer, floating buttons) comes from `layout.tsx`.

| URL | Folder | What it is | Data |
|---|---|---|---|
| `/` | `page.tsx` + `home/` | Home page. Sections live in `home/` (there is no `/home` page) | Static |
| `/product` | `product/` | Product overview: hub diagram, pillars, foundation | Static |
| `/platform` | `platform/` | The four pillars (Sell direct, Distribute, Manage, Retain), one sub-folder each. `?pillar=` picks the pillar, so this page renders per request | Static, dynamic render |
| `/channel-manager` | `channel-manager/` | Channel manager product page | Static |
| `/host-pms` | `host-pms/` | PMS (Host) product page | Static |
| `/solutions-by-segment` | `solutions-by-segment/` | Hotels, hotel groups, operators | Static |
| `/why-direct-booking` | `why-direct-booking/` | Direct booking vs OTA story | Static |
| `/pricing-page` | `pricing-page/` | Plans, comparison table, add-ons, ROI calculator | Static |
| `/about` | `about/` | Company, leadership, investors, milestones | Static |
| `/contact` | `contact/` | Demo request form (reCAPTCHA) | Static + `/api/leads` |
| `/resources` | `resources/` | Resource hub: featured posts, blog teaser, guides, newsletter | **Sanity** |
| `/blog` | `blog/` | All posts, paginated (`/blog/page/N`) | **Sanity** |
| `/blog/category/<slug>` | `blog/category/[category]/` | Posts in one category (`…/page/N`) | **Sanity** |
| `/blog/search?q=` | `blog/search/` | Full-text search | **Sanity**, per request |
| `/<post-slug>` | `[slug]/` | **A blog post.** Posts sit at the site root, same URLs as the old WordPress site ([§13](#13-redirects-and-blog-urls)) | **Sanity** |
| `/customer-case-studies` | `customer-case-studies/` | Customer stories (`…/page/N`, `…/<slug>`) | **Sanity** |
| `/privacy-policy`, `/terms-conditions`, `/refund-policy`, `/cancellation-policy` | one folder each | Legal pages: text in `content.ts`, layout from `LegalPage` | Static |
| `/api/leads` | `api/leads/route.ts` | POST: contact form → datamart webhook | Server |
| `/api/discount-leads` | `api/discount-leads/route.ts` | POST: "Claim 30% discount" popup → datamart webhook | Server |

Other files in `src/app/`:

- `layout.tsx`: the root layout. Loads the fonts (Urbanist for headings, Inter for body), draws the dashed frame rails, and renders `Navbar`, `Footer`, `WhatsAppButton`, `BackToTop` and `DiscountPopup` on every page.
- `globals.css`: Tailwind import, theme tokens and base styles ([§9](#9-styling)).
- `icon.png`: the favicon (Next serves it automatically).

**How Next picks a route:** fixed folders (`/about`, `/blog`…) always win over the dynamic `[slug]` folder. So `/<anything>` that isn't a page goes to the blog post route, which returns a 404 when no post has that slug.

**Rendering:** pages are static by default. Sanity pages are pre-built at build time and refreshed every 60 seconds (`REVALIDATE_SECONDS` in `src/lib/sanity/client.ts`). New posts render on first visit. `/platform` and `/blog/search` render per request because they read query strings.

---

## 5. How a page folder is organised

Every page follows the same pattern:

```
src/app/pricing-page/
├── page.tsx          the route: metadata + the sections in order. Keep it short.
├── PricingHero.tsx   one file per section, PascalCase, named after what it shows
├── Plans.tsx
├── CompareTable.tsx
├── RoiCalculator.tsx a client component ("use client") because it has state
└── data.ts           the copy and numbers for this page (text, lists, prices, links)
```

- **`page.tsx`** exports `metadata` (title, description) and returns `<main>` with the sections, often separated by `<SectionDivider />`.
- **Section components** that are only used on this page stay in the page folder. A component used by two or more pages moves to `src/components/reusable/`.
- **`data.ts`** holds the content (headings, bullet lists, stats, links), so copy changes don't touch layout code. Legal pages use `content.ts` the same way.
- **Sub-folders** group a big page's parts: `platform/sell-direct/`, `platform/distribute/`, … each with its own section component, `data.ts` and visuals.
- **Visuals** (mock dashboards, diagrams, phone screens) are components too, e.g. `channel-manager/ChannelSyncVisual.tsx` and `platform/sell-direct/visuals.tsx`.
- Files named `dummy-images.ts` hold **temporary** remote placeholder images ([§17](#17-known-placeholders-and-loose-ends)).

---

## 6. Shared components (`src/components/`)

### `layout/`: on every page (rendered by `layout.tsx`)

| Component | What |
|---|---|
| `Navbar` | Sticky top navigation, Platform dropdown (one tile per pillar), mobile menu |
| `Footer` | Site footer and links |
| `SectionDivider` | Full-width dashed line with dots where it meets the frame rails |
| `WhatsAppButton` | Floating chat button, bottom left |
| `BackToTop` | Floating button, bottom right, appears after scrolling |
| `DiscountPopup` | "Claim 30% discount" side tab and form, posts to `/api/discount-leads` |

### `reusable/`: building blocks used by several pages

| Component | What |
|---|---|
| `SectionHeading` | Badge pill + h2 + optional description |
| `SplitHero` | Inner-page hero: copy and CTAs on the left, a visual on the right |
| `CtaBanner` | Closing call-to-action banner (`orange` or `dark` variant) |
| `Platform` | Product overview cards |
| `FeatureShowcase`, `IconCardGrid`, `ControlRoomSection`, `GrowthPath`, `StickyStack`, `WarmGradientSection` | Section layouts used on product pages |
| `StatCards`, `StatsBand`, `CountUp` | Numbers that count up on scroll. `StatsBand` holds the company-wide headline numbers in one place |
| `HumanSupport` | "Talk to a human" support block |
| `Reveal` | Fade/slide-in wrapper for scroll animations |
| `LegalPage` | Plain-text layout for the four legal pages |
| `ArticleDetail` | Blog post template (header, cover, body, related posts) |
| `PostCard` | Blog card (cover image or coloured cover word) |
| `PortableTextBody` | Renders Sanity rich text: all typography for article bodies lives here |
| `Pagination` | Page links for the blog and customer stories |

### `ui/`: shadcn/ui primitives

`button.tsx` and `navigation-menu.tsx`, generated by the shadcn CLI (settings in `components.json`) and built on `@base-ui/react`. Add more with `npx shadcn add <component>`. They're meant to be edited, not treated as a library.

### Root

`AnimatedButton` (the pill CTA with the hover colour swap) and `PillLinks`.

---

## 7. Library code (`src/lib/`)

| Path | What |
|---|---|
| `sanity/client.ts` | The only Sanity client. `sanityFetch()` runs every query with the 60 s cache. Server-only |
| `sanity/queries.ts` | All GROQ queries, shaped to match `content/types.ts` |
| `content/posts.ts`, `content/caseStudies.ts` | Data access functions (`getPost`, `getPostPage`, `searchPosts`…). **Pages call these, never Sanity directly.** Server-only |
| `content/types.ts` | TypeScript types for posts, categories and case studies |
| `content/format.ts` | URL builders (`postHref`, `blogPageHref`, `caseStudyHref`…) and date formatting. Safe in client components. **Always build content URLs with these**, never by hand |
| `redirects/wordpress.ts` | Old WordPress URL map: used by the 301 redirects and by the migration script |
| `image.ts` | Central list of static image imports from `public/` ([§8](#8-images-and-static-files)) |
| `utils.ts` | `cn()`: joins class names (used by shadcn components) |

`"server-only"` at the top of a file makes the build fail if a client component imports it. That keeps the Sanity client and any token out of the browser bundle.

---

## 8. Images and static files

- Files live in `public/`, grouped by page: `public/home/`, `public/about/`, `public/company-logo/`, `public/company-marque/` (logo strip), `public/customer-case-studies/`, `public/products/`, `public/reusable/`.
- **Static imports go through `src/lib/image.ts`**: import the file there, export it under a readable name, then use it as `import { founderPhoto } from "@/lib/image"`. Static imports give `next/image` the width and height automatically, so there's no layout shift and you get blur placeholders.
- Always render images with `next/image` (`<Image>`), not `<img>`.
- **Remote images** need their host listed in `next.config.ts` → `images.remotePatterns`. Currently that's `cdn.sanity.io` (CMS images), plus temporary placeholder hosts (`picsum.photos`, `fastly.picsum.photos`, `i.pravatar.cc`) that should be removed once real photos are in.
- Some file names contain spaces or don't match the hotel shown. `image.ts` comments say which is which.

---

## 9. Styling

- **Tailwind CSS v4, configured in CSS.** There is no `tailwind.config.js`. Theme tokens are in `src/app/globals.css` under `@theme inline` and `:root`.
- Key tokens:

  | Token | Value | Use |
  |---|---|---|
  | `primary` | `#F97518` (Bookingjini orange) | `bg-primary`, `text-primary`, `border-primary` |
  | `background` | `#F5F5F5` | Page grey |
  | `frame` | `#DCDCDC` | Dashed frame rails and dividers |
  | `font-heading` | Urbanist | Headings (`font-heading`) |
  | `font-sans` | Inter | Body text (default) |

- The text colour `#1E0D01` (near-black brown) is used directly in many components, e.g. `text-[#1E0D01]/75`.
- **`container`** is a custom utility: full width, centred, max 1200 px. Sections put their content in `container`. The dashed vertical rails in `layout.tsx` follow the same width.
- A `.dark` theme block exists (from the shadcn defaults), but the site doesn't use dark mode.
- Class merging: `cn("…", condition && "…")` from `@/lib/utils`.
- `tw-animate-css` provides small CSS animations; bigger motion uses framer-motion.

---

## 10. Animation

- **framer-motion** drives scroll reveals, hero sequences, count-ups and interactive visuals. Components that use it are client components (`"use client"`).
- `Reveal` (`components/reusable/Reveal.tsx`) is the standard "fade in as it scrolls into view" wrapper, with `index` for staggering and `from` for direction. Use it rather than writing new `motion` code for simple reveals.
- `app/home/timing.ts` holds the home hero's timing, so later sections can start in step with it.

---

## 11. Forms and API routes

Both forms send to our own API route, which forwards to the Bookingjini **datamart** webhook. The browser never talks to datamart directly.

```
Contact form (contact/ContactForm.tsx)
  → contact/send.ts → POST /api/leads → datamart webhook (form name "Demo Request Form")

Discount popup (components/layout/DiscountPopup.tsx)
  → POST /api/discount-leads → datamart webhook (form name "30% Discount Popup")
```

- **Validation happens on the server** (required fields, email/phone format, length limits), and the API returns user-facing error messages.
- **Bots:** both forms have a hidden honeypot field (`website`). If it's filled, the API replies "ok" and sends nothing. The contact form also has **reCAPTCHA v2** (`contact/Recaptcha.tsx`). The token is passed through to datamart, which verifies it. Don't verify it in our route as well: tokens are single-use, so datamart's check would then fail.
- The form names are what datamart filters on, so keep them in step with datamart.
- Upstream calls time out after 10 seconds.

---

## 12. Content from Sanity, in one paragraph

The blog and customer stories come from Sanity. Editors use the Studio (`studio/`). The site reads content through `src/lib/content/*` → `src/lib/sanity/client.ts`. Changes appear within 60 seconds of publishing. Everything else on the site (product pages, pricing, about…) is static copy in each page's `data.ts`, and changing it means a code change and a deploy. Full details: [`sanity.md`](sanity.md).

---

## 13. Redirects and blog URLs

- **Blog posts live at the site root: `bookingjini.com/<slug>`.** These are the same URLs the old WordPress site used, so posts keep their Google rankings with no redirect. The route is `src/app/[slug]/page.tsx`. The listing, categories and search stay under `/blog`.
- Because posts share the root with pages, **a post can't use a slug that a page already uses**. Sanity Studio blocks those slugs using the list in `studio/schemaTypes/reservedSlugs.ts`. **When you add a top-level page or public folder, add its name to that list.**
- **301 redirects** for old WordPress URLs that don't exist on the new site are in `src/lib/redirects/wordpress.ts`, loaded by `next.config.ts`:
  - old product pages (`/booking-engine/` → `/platform?pillar=sell-direct#pillars`, `/get-started/` → `/contact`, …)
  - category archives (`/category/<slug>/` → `/blog/category/<slug>`)
  - author archives (`/author/…` → `/blog`)
  - `/blog/<slug>` → `/<slug>`, for any link from when posts lived under `/blog`
- Next removes trailing slashes (`/about/` → `/about`, 308) before redirects run.
- After changing `wordpress.ts`, restart the dev server, or save `next.config.ts`. Next only reloads config when that file itself changes.

---

## 14. Conventions

- **Server components by default.** Add `"use client"` only for state, effects, event handlers or framer-motion, and keep client components as small as possible.
- **Data access only through `src/lib/content/`.** Never import the Sanity client in a component.
- **URLs through `src/lib/content/format.ts`** (`postHref`, `blogPageHref`…). Never hand-write `/blog/...` or post links.
- **Copy in `data.ts`**, layout in components.
- **One section per file**, named for what it shows (`PricingHero`, `CompareTable`). Shared components go to `components/reusable/` only once a second page needs them.
- **Imports:** use `@/…` for anything outside the current page folder, and relative `./` inside it.
- **Images:** static ones through `src/lib/image.ts` and `next/image`. Remote hosts must be listed in `next.config.ts`.
- **Secrets:** never in `NEXT_PUBLIC_*` variables, never committed. Server-only modules start with `import "server-only"`.
- **Markers:** `// TEMP:` for stand-ins that must be replaced before launch, and `// TODO:` for open items. `home/Placeholder.tsx` highlights copy that's still a placeholder on screen.
- **Comments** explain *why*, not what.
- Match the existing style: double or single quotes as the file already uses, and Tailwind classes inline.

---

## 15. Recipes

### Add a new page

1. Create `src/app/<url-name>/page.tsx` with `export const metadata = { title: "… | Booking Jini", description: "…" }` and a `<main>`.
2. Add one component per section in the same folder, plus `data.ts` for the copy.
3. Reuse `SplitHero`, `SectionHeading`, `CtaBanner`, `Reveal` and the rest from `components/reusable/` where they fit.
4. Link it from `components/layout/Navbar.tsx` and/or `Footer.tsx`.
5. **Add `<url-name>` to `studio/schemaTypes/reservedSlugs.ts`**, so no blog post can take that URL. Then run `npm run deploy` in `studio/` to update the hosted Studio.
6. Run `npx tsc --noEmit` and `npm run lint`, and check the page in the browser on mobile and desktop widths.

### Change text, prices or numbers

Edit the page's `data.ts` (or `content.ts` for legal pages). Company-wide headline numbers are in `components/reusable/StatsBand.tsx`.

### Add an image

Put the file in the matching `public/<page>/` folder, import and export it in `src/lib/image.ts`, then use `<Image src={name} alt="…" />`.

### Add a shadcn component

`npx shadcn add <name>`. It lands in `src/components/ui/`, where you can edit it.

### Add a redirect

Edit `src/lib/redirects/wordpress.ts` (old WordPress paths), or add an entry to `redirects()` in `next.config.ts` for anything else. Use a 301 for permanent moves.

---

## 16. Checks, build and deploy

Before pushing:

```powershell
npx tsc --noEmit           # types
npm run lint               # ESLint (src; studio/ is ignored)
npm run build              # full production build: proves every static page and post renders
```

`cd studio; npm run typecheck` checks the Studio and its scripts.

- **Build needs Sanity:** pages that use Sanity are pre-rendered at build time, so the build machine needs the env vars and HTTPS access to `api.sanity.io` / `apicdn.sanity.io`.
- **Stale data in a build:** Next keeps a fetch cache in `.next/cache/fetch-cache` between builds, and a build can reuse old content from it. Delete that folder if a build shows content that has since been deleted. Live pages correct themselves within 60 s either way.
- **Deploy:** any Node host that supports Next.js 16 works. Set the env vars from [§2](#2-getting-started) on the host.
- **Rollback:** redeploy the previous build. Content in Sanity is separate and doesn't roll back with the code.
- The Studio is deployed separately (`cd studio; npm run deploy`). See [`sanity.md` §12](sanity.md#12-deploying-hosting-and-rollback).

---

## 17. Known placeholders and loose ends

Search the code for `TEMP:` and `TODO:` to get the current list. As of this update:

- **Placeholder images:** `about/dummy-images.ts`, `solutions-by-segment/dummy-images.ts`, `contact/data.ts` (picsum) and `HumanSupport` (pravatar). Remove their hosts from `next.config.ts` once real photos are in.
- **Dummy copy:** contact phone numbers and address (`contact/data.ts`), founder quotes, office address and press kit (`about/`), certifications (`product/data.ts`), several `#` links and titles on `/resources` (`resources/data.ts`).
- **Broken links:**
  - `/products` (`solutions-by-segment/SegmentHero.tsx`) should probably be `/product`.
  - `/customer` (`why-direct-booking/DirectStrategy.tsx`) doesn't exist.
  - On `/resources` (`resources/data.ts`), the "Read the report" card and one story card link to dummy posts that were deleted. They need real post slugs.
- **Unused imports:** ESLint reports 11 warnings (unused imports) in `about/`, `home/Faq.tsx`, `pricing-page/PricingHero.tsx`, `product/page.tsx`, `Footer.tsx` and `SectionHeading.tsx`.
- **Not built yet:** `sitemap.ts`, `metadataBase` (absolute canonical/OG URLs), on-demand revalidation, and the newsletter provider. See [`sanity.md` §14](sanity.md#14-decisions-open-items-and-rules).
- `README.md` is still the `create-next-app` default. This file is the real overview.
