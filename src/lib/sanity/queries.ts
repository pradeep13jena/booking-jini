import { defineQuery } from "groq";

// GROQ projections shape Sanity documents into the types in src/lib/content/types.ts,
// so components never see raw Sanity fields (_id, slug.current, refs).

const POST_CARD_FIELDS = /* groq */ `
  "id": _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  featured,
  "category": category->{ "id": _id, title, "slug": slug.current },
  "author": author->{ "id": _id, name, role },
  "cover": {
    "label": coalesce(coverLabel, title),
    "tone": coalesce(coverTone, "orange"),
    "image": select(defined(coverImage.asset) => {
      "url": coverImage.asset->url,
      "alt": coalesce(coverImage.alt, title)
    })
  }
`;

// Only complete posts: a slug and category are required to render a card
const PUBLISHED_POSTS = /* groq */ `*[_type == "post" && defined(slug.current) && defined(category) && defined(publishedAt)]`;

export const POSTS_QUERY = defineQuery(`
  ${PUBLISHED_POSTS} | order(publishedAt desc) { ${POST_CARD_FIELDS} }
`);

export const CATEGORIES_QUERY = defineQuery(`
  *[_type == "category" && defined(slug.current)] | order(title asc) { "id": _id, title, "slug": slug.current }
`);

export const POST_SLUGS_QUERY = defineQuery(`
  ${PUBLISHED_POSTS}.slug.current
`);

// Article body (blockContent). Images get their URL and size resolved here, so next/image needs no extra lookup
const BODY_FIELDS = /* groq */ `
  "body": body[] {
    ...,
    _type == "image" => {
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height,
      alt,
      caption
    }
  },
  "seo": { "title": seo.title, "description": seo.description }
`;

export const POST_QUERY = defineQuery(`
  ${PUBLISHED_POSTS}[slug.current == $slug][0] {
    ${POST_CARD_FIELDS},
    ${BODY_FIELDS},
    "related": ${PUBLISHED_POSTS}[category._ref == ^.category._ref && _id != ^._id]
      | order(publishedAt desc)[0...3] { ${POST_CARD_FIELDS} }
  }
`);

// ---- Blog archive (/blog, /blog/page/N, /blog/category/<slug>) ----

// One page of posts plus the total in a single request. $category: a category slug, or null for all.
// _id breaks ties so posts with the same date never swap between pages. $start/$end: 0-based, end exclusive.
const POSTS_IN_CATEGORY = /* groq */ `${PUBLISHED_POSTS}[$category == null || category->slug.current == $category]`;

export const POST_PAGE_QUERY = defineQuery(`{
  "total": count(${POSTS_IN_CATEGORY}),
  "items": ${POSTS_IN_CATEGORY} | order(publishedAt desc, _id asc) [$start...$end] { ${POST_CARD_FIELDS} }
}`);

// Categories that have at least one post, with counts (archive tabs and static params)
export const CATEGORY_COUNTS_QUERY = defineQuery(`
  *[_type == "category" && defined(slug.current)] {
    "id": _id,
    title,
    "slug": slug.current,
    "count": count(${PUBLISHED_POSTS}[category._ref == ^._id])
  }[count > 0] | order(title asc)
`);

// Search: every word must match (prefix match: "comm*" finds "commission") in the
// title, excerpt, category or body text. Best matches first, then newest.
const SEARCH_FILTER = /* groq */ `[title, excerpt, category->title, pt::text(body)] match $terms`;

export const POST_SEARCH_QUERY = defineQuery(`{
  "total": count(${PUBLISHED_POSTS}[${SEARCH_FILTER}]),
  "items": ${PUBLISHED_POSTS}[${SEARCH_FILTER}]
    | score(title match $terms, excerpt match $terms)
    | order(_score desc, publishedAt desc, _id asc) [$start...$end] { ${POST_CARD_FIELDS} }
}`);


// ---- Customer stories ----

const CASE_STUDY_CARD_FIELDS = /* groq */ `
  "id": _id,
  "slug": slug.current,
  title,
  hotelName,
  hotelType,
  location,
  propertySize,
  "cover": select(defined(coverImage.asset) => {
    "url": coverImage.asset->url,
    "alt": coalesce(coverImage.alt, hotelName)
  }),
  "stats": coalesce(stats[] { value, accent, label }, []),
  summaryHeading,
  summary,
  "products": coalesce(products, []),
  ctaText,
  publishedAt
`;

// Only complete stories: a slug and date are required to list and order them
const PUBLISHED_CASE_STUDIES = /* groq */ `*[_type == "caseStudy" && defined(slug.current) && defined(publishedAt)]`;

// One page of stories plus the total, in a single request. _id breaks ties so
// stories with the same date never swap between pages. $start/$end: 0-based, end exclusive.
export const CASE_STUDY_PAGE_QUERY = defineQuery(`{
  "total": count(${PUBLISHED_CASE_STUDIES}),
  "items": ${PUBLISHED_CASE_STUDIES} | order(publishedAt desc, _id asc) [$start...$end] { ${CASE_STUDY_CARD_FIELDS} }
}`);

export const CASE_STUDY_SLUGS_QUERY = defineQuery(`
  ${PUBLISHED_CASE_STUDIES}.slug.current
`);

export const CASE_STUDY_QUERY = defineQuery(`
  ${PUBLISHED_CASE_STUDIES}[slug.current == $slug][0] {
    ${CASE_STUDY_CARD_FIELDS},
    ${BODY_FIELDS}
  }
`);
