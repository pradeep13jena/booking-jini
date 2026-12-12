import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { parsePageParam } from "@/components/reusable/Pagination";
import { blogPageHref } from "@/lib/content/format";
import { getCategoriesWithCounts, getPostPage } from "@/lib/content/posts";
import { BlogArchive } from "./BlogArchive";

// Shared by the four archive routes: /blog, /blog/page/N, /blog/category/<slug>, /blog/category/<slug>/page/N.

const ALL_DESCRIPTION =
  "Guides, reports and quick tips for hoteliers on direct bookings, OTA commission, pricing and revenue management.";

// Turns the raw [page] segment into a number. Bad values 404; "/page/1" redirects to the base URL.
export function resolvePage(raw: string | undefined, category: string | null = null) {
  if (raw === undefined) return 1;
  const page = parsePageParam(raw);
  if (!page) notFound();
  if (page === 1) permanentRedirect(blogPageHref(1, category));
  return page;
}

async function findCategory(slug: string | null) {
  if (!slug) return null;
  const category = (await getCategoriesWithCounts()).find((c) => c.slug === slug);
  // Unknown category, or one with no posts yet → 404
  if (!category) notFound();
  return category;
}

export async function archiveMetadata(categorySlug: string | null, page: number): Promise<Metadata> {
  const category = categorySlug ? (await getCategoriesWithCounts()).find((c) => c.slug === categorySlug) : null;
  if (categorySlug && !category) return {};
  const name = category ? `${category.title} articles` : "Blog";
  return {
    title: `${name}${page > 1 ? `, Page ${page}` : ""} | Booking Jini`,
    description: category ? `${category.title} articles for hoteliers from the Bookingjini team.` : ALL_DESCRIPTION,
  };
}

export async function ArchivePage({ categorySlug, page }: { categorySlug: string | null; page: number }) {
  const [category, categories, data] = await Promise.all([
    findCategory(categorySlug),
    getCategoriesWithCounts(),
    getPostPage(page, categorySlug),
  ]);
  // Past the last page → 404 (page 1 of an empty blog still renders its empty state)
  if (page > 1 && data.items.length === 0) notFound();

  return (
    <BlogArchive
      title={category ? category.title : "All articles"}
      description={category ? `${category.title} articles for hoteliers from the Bookingjini team.` : ALL_DESCRIPTION}
      data={data}
      categories={categories}
      activeCategory={categorySlug}
      hrefFor={(n) => blogPageHref(n, categorySlug)}
    />
  );
}

// Static params helpers: page numbers 2..N for a given total
export function laterPages(total: number, perPage: number) {
  const pageCount = Math.ceil(total / perPage);
  return Array.from({ length: Math.max(0, pageCount - 1) }, (_, i) => String(i + 2));
}
