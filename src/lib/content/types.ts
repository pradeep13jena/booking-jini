import type { PortableTextBlock } from "@portabletext/react";

// Content types shared by /resources and /blog. GROQ projections in
// src/lib/sanity/queries.ts return exactly these shapes. Optional Sanity
// fields come back as null (not undefined), hence the `| null`s.

export type Category = {
  id: string;
  title: string;
  slug: string;
};

export type Author = {
  id: string;
  name: string;
  role?: string | null;
};

// Cards without a cover image show a short word on a coloured panel instead
export type CoverTone = "orange" | "peach";

export type Cover = {
  label: string;
  tone: CoverTone;
  image?: { url: string; alt: string } | null; // wins over the label when set
};

export type Post = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string; // ISO date
  category: Category;
  author?: Author | null;
  featured?: boolean | null;
  cover: Cover;
};

// Image block inside an article body (asset URL and size resolved by the query)
export type BodyImage = {
  _type: "image";
  _key: string;
  url: string;
  width: number;
  height: number;
  alt?: string | null;
  caption?: string | null;
};

export type PostDetail = Post & {
  body: (PortableTextBlock | BodyImage)[] | null;
  seo: { title?: string | null; description?: string | null };
  related: Post[];
};
