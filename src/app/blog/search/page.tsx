import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { parsePageParam } from "@/components/reusable/Pagination";
import { blogSearchHref } from "@/lib/content/format";
import { getCategoriesWithCounts, searchPosts } from "@/lib/content/posts";
import { BlogArchive } from "../BlogArchive";

type Props = { searchParams: Promise<{ q?: string | string[]; page?: string | string[] }> };

// Search results are rendered per request and kept out of Google (thin, endless URL variations)
export const metadata: Metadata = {
  title: "Search articles | Booking Jini",
  robots: { index: false, follow: true },
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default async function BlogSearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = (first(params.q) ?? "").trim().slice(0, 80);
  const rawPage = first(params.page);
  const page = rawPage === undefined ? 1 : parsePageParam(rawPage);
  if (!page) notFound();

  const [data, categories] = await Promise.all([searchPosts(q, page), getCategoriesWithCounts()]);
  if (page > 1 && data.items.length === 0) notFound();

  return (
    <BlogArchive
      title={q ? "Search results" : "Search articles"}
      description={q ? "Articles matching your search, best matches first." : "Type a word or two to find an article."}
      data={data}
      categories={categories}
      query={q}
      hrefFor={(n) => blogSearchHref(q, n)}
      emptyMessage={q ? "No articles match. Try a different or shorter word." : "Type a word above to search."}
    />
  );
}
