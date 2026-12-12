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

export type ArticleBody = (PortableTextBlock | BodyImage)[];

export type Seo = { title?: string | null; description?: string | null };

export type PostDetail = Post & {
  body: ArticleBody | null;
  seo: Seo;
  related: Post[];
};

// Customer stories (/customer-case-studies)

export type CaseStudyStat = { value: string; accent?: string | null; label: string };

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  hotelName: string;
  hotelType?: string | null;
  location: string;
  propertySize?: string | null;
  cover?: { url: string; alt: string } | null;
  stats: CaseStudyStat[];
  summaryHeading: string;
  summary: string;
  products: string[];
  ctaText: string;
  publishedAt: string; // ISO date
};

export type CaseStudyDetail = CaseStudy & {
  body: ArticleBody | null;
  seo: Seo;
};

// One page of a paginated list. `page` is 1-based.
export type Paged<T> = {
  items: T[];
  total: number;
  page: number;
  pageCount: number;
  perPage: number;
};

export type CaseStudyPage = Paged<CaseStudy>;

export type PostPage = Paged<Post>;

export type CategoryWithCount = Category & { count: number };
