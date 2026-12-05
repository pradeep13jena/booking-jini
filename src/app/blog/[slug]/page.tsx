import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticleDetail } from '@/components/reusable/ArticleDetail';
import { getPost, getPostSlugs } from '@/lib/content/posts';

type Props = { params: Promise<{ slug: string }> };

// Pre-render every published post at build; posts published later render on first visit
export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: `${post.seo.title ?? post.title} | Booking Jini`,
    description: post.seo.description ?? post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  // Unknown slug → 404. Sanity errors are thrown by getPost and reach the error page instead.
  if (!post) notFound();

  return <ArticleDetail post={post} />;
}
