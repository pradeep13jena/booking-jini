import type { CaseStudy, Post } from "./types";

// Helpers safe for both server and client components (posts.ts is server-only)

export function postHref(post: Pick<Post, "slug">) {
  // Posts live at the site root (/<slug>), the same URLs the WordPress site used, so old links keep their rankings
  return `/${post.slug}`;
}

export const BLOG_PATH = "/blog";

// Blog archive URLs. Page 1 has no /page/1 suffix, so each page has exactly one URL.
export function blogPageHref(page: number, category?: string | null) {
  const base = category ? `${BLOG_PATH}/category/${category}` : BLOG_PATH;
  return page <= 1 ? base : `${base}/page/${page}`;
}

export function blogSearchHref(q: string, page = 1) {
  const params = new URLSearchParams({ q });
  if (page > 1) params.set("page", String(page));
  return `${BLOG_PATH}/search?${params}`;
}

export const CASE_STUDIES_PATH = "/customer-case-studies";

export function caseStudyHref(story: Pick<CaseStudy, "slug">) {
  return `${CASE_STUDIES_PATH}/${story.slug}`;
}

// Page 1 is the landing page itself (jumps to the stories section); later pages
// are /customer-case-studies/page/N, which can be crawled and built statically.
export function caseStudiesPageHref(page: number) {
  return page <= 1 ? `${CASE_STUDIES_PATH}#stories` : `${CASE_STUDIES_PATH}/page/${page}`;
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
