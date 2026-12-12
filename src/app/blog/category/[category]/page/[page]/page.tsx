import type { Metadata } from "next";

import { getCategoriesWithCounts, POSTS_PER_PAGE } from "@/lib/content/posts";
import { ArchivePage, archiveMetadata, laterPages, resolvePage } from "../../../../archive";

type Props = { params: Promise<{ category: string; page: string }> };

// Pre-build pages 2..N of every category
export async function generateStaticParams() {
  const categories = await getCategoriesWithCounts();
  return categories.flatMap((category) =>
    laterPages(category.count, POSTS_PER_PAGE).map((page) => ({ category: category.slug, page }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, page } = await params;
  return archiveMetadata(category, Number(page) || 1);
}

export default async function BlogCategoryArchivePage({ params }: Props) {
  const { category, page } = await params;
  return <ArchivePage categorySlug={category} page={resolvePage(page, category)} />;
}
