import type { Post } from "./types";

// Helpers safe for both server and client components (posts.ts is server-only)

export function postHref(post: Pick<Post, "slug">) {
  return `/blog/${post.slug}`;
}

// UTC keeps the server and browser output identical (no hydration mismatch)
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPostDate(iso: string) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : dateFormat.format(date);
}
