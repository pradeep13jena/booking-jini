import type { Metadata } from "next";

import { getPostPage, POSTS_PER_PAGE } from "@/lib/content/posts";
import { ArchivePage, archiveMetadata, laterPages, resolvePage } from "../../archive";

type Props = { params: Promise<{ page: string }> };

// Pre-build pages 2..N. Pages added later (more posts) render on first visit.
export async function generateStaticParams() {
  const { total } = await getPostPage(1);
  return laterPages(total, POSTS_PER_PAGE).map((page) => ({ page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return archiveMetadata(null, Number((await params).page) || 1);
}

export default async function BlogArchivePage({ params }: Props) {
  const page = resolvePage((await params).page);
  return <ArchivePage categorySlug={null} page={page} />;
}
