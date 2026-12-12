import type { Metadata } from "next";

import { ArchivePage, archiveMetadata } from "./archive";

// /blog: page 1 of all articles. Later pages: /blog/page/N
export async function generateMetadata(): Promise<Metadata> {
  return archiveMetadata(null, 1);
}

export default function BlogIndexPage() {
  return <ArchivePage categorySlug={null} page={1} />;
}
