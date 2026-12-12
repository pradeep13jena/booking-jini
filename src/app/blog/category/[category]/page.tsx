import type { Metadata } from "next";

import { getCategoriesWithCounts } from "@/lib/content/posts";
import { ArchivePage, archiveMetadata } from "../../archive";

type Props = { params: Promise<{ category: string }> };

// One archive per category that has posts. Later pages: /blog/category/<slug>/page/N
export async function generateStaticParams() {
  const categories = await getCategoriesWithCounts();
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return archiveMetadata((await params).category, 1);
}

export default async function BlogCategoryPage({ params }: Props) {
  return <ArchivePage categorySlug={(await params).category} page={1} />;
}
