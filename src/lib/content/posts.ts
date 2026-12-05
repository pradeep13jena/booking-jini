import { cache } from "react";

import { sanityFetch } from "@/lib/sanity/client";
import { CATEGORIES_QUERY, POST_QUERY, POST_SLUGS_QUERY, POSTS_QUERY } from "@/lib/sanity/queries";
import type { Category, Post, PostDetail } from "./types";

// Blog data access. Components call these, never Sanity directly.
// cache(): several components on one page can ask for the same data with one request.

export const getPosts = cache(() => sanityFetch<Post[]>(POSTS_QUERY));

export const getCategories = cache(() => sanityFetch<Category[]>(CATEGORIES_QUERY));

export const getPostSlugs = cache(() => sanityFetch<string[]>(POST_SLUGS_QUERY));

export const getPost = cache((slug: string) => sanityFetch<PostDetail | null>(POST_QUERY, { slug }));

// Newest posts marked "featured" first, topped up with the newest remaining posts
export async function getFeaturedPosts(count = 3): Promise<Post[]> {
  const posts = await getPosts();
  const featured = posts.filter((post) => post.featured);
  const rest = posts.filter((post) => !post.featured);
  return [...featured, ...rest].slice(0, count);
}
