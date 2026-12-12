import { cache } from "react";

import { sanityFetch } from "@/lib/sanity/client";
import {
  CATEGORIES_QUERY,
  CATEGORY_COUNTS_QUERY,
  POST_PAGE_QUERY,
  POST_QUERY,
  POST_SEARCH_QUERY,
  POST_SLUGS_QUERY,
  POSTS_QUERY,
} from "@/lib/sanity/queries";
import type { Category, CategoryWithCount, Post, PostDetail, PostPage } from "./types";

// Blog data access. Components call these, never Sanity directly.
// cache(): several components on one page can ask for the same data with one request.

// Posts per page on /blog, category archives and search (4 rows of 3)
export const POSTS_PER_PAGE = 12;

export const getPosts = cache(() => sanityFetch<Post[]>(POSTS_QUERY));

export const getCategories = cache(() => sanityFetch<Category[]>(CATEGORIES_QUERY));

export const getCategoriesWithCounts = cache(() => sanityFetch<CategoryWithCount[]>(CATEGORY_COUNTS_QUERY));

export const getPostSlugs = cache(() => sanityFetch<string[]>(POST_SLUGS_QUERY));

export const getPost = cache((slug: string) => sanityFetch<PostDetail | null>(POST_QUERY, { slug }));

function toPage(page: number, { items, total }: { items: Post[]; total: number }): PostPage {
  return { items, total, page, pageCount: Math.max(1, Math.ceil(total / POSTS_PER_PAGE)), perPage: POSTS_PER_PAGE };
}

function range(page: number) {
  const start = (page - 1) * POSTS_PER_PAGE;
  return { start, end: start + POSTS_PER_PAGE };
}

// `page` is 1-based; `category` is a category slug (null = all posts).
// A page past the end comes back with no items (callers 404 on it).
export const getPostPage = cache(async (page: number, category: string | null = null): Promise<PostPage> =>
  toPage(page, await sanityFetch<{ items: Post[]; total: number }>(POST_PAGE_QUERY, { ...range(page), category }))
);

// Turns "ota  Commission" into ["ota*", "commission*"]: every word must match, as a prefix.
// Capped at 8 words and 80 characters to keep the query cheap.
function searchTerms(q: string) {
  return q
    .slice(0, 80)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 8)
    .map((word) => `${word}*`);
}

export const searchPosts = cache(async (q: string, page: number): Promise<PostPage> => {
  const terms = searchTerms(q);
  if (terms.length === 0) return toPage(page, { items: [], total: 0 });
  return toPage(page, await sanityFetch<{ items: Post[]; total: number }>(POST_SEARCH_QUERY, { ...range(page), terms }));
});

// Newest posts marked "featured" first, topped up with the newest remaining posts
export async function getFeaturedPosts(count = 3): Promise<Post[]> {
  const posts = await getPosts();
  const featured = posts.filter((post) => post.featured);
  const rest = posts.filter((post) => !post.featured);
  return [...featured, ...rest].slice(0, count);
}
