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

// Body images get their URL and size resolved here, so next/image needs no extra lookup
export const POST_QUERY = defineQuery(`
  ${PUBLISHED_POSTS}[slug.current == $slug][0] {
    ${POST_CARD_FIELDS},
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
    "seo": { "title": seo.title, "description": seo.description },
    "related": ${PUBLISHED_POSTS}[category._ref == ^.category._ref && _id != ^._id]
      | order(publishedAt desc)[0...3] { ${POST_CARD_FIELDS} }
  }
`);
