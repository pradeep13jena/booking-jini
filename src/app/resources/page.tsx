import type { Metadata } from 'next';

import { SectionDivider } from '@/components/layout/SectionDivider';
import { getCategories, getFeaturedPosts, getPosts } from '@/lib/content/posts';
import { ResourcesHero } from './ResourcesHero';
import { Featured } from './Featured';
import { FreeTools } from './FreeTools';
import { BlogSection } from './BlogSection';
import { RevenueSeries } from './RevenueSeries';
import { MetricsCheatSheet } from './MetricsCheatSheet';
import { GoDeeper } from './GoDeeper';
import { CustomerStories } from './CustomerStories';
import { HelpCentre } from './HelpCentre';
import { BLOG_TEASER_SIZE } from './data';

export const metadata: Metadata = {
  title: 'Resources | Booking Jini',
  description:
    'Free guides, tools and articles for hoteliers on direct bookings, OTA commission, pricing and revenue management.',
};

// Blog content comes from Sanity via src/lib/content/posts.ts (refreshed every 60s);
// everything else on the page is static copy in ./data.ts
export default async function ResourcesPage() {
  const [posts, categories, featured] = await Promise.all([getPosts(), getCategories(), getFeaturedPosts(3)]);

  // Posts already shown in the featured block are left out of the grid. Only the newest
  // few per tab go to the browser (not the whole archive): the full list is on /blog.
  const featuredIds = new Set(featured.map((post) => post.id));
  const rest = posts.filter((post) => !featuredIds.has(post.id));
  const keep = new Set(rest.slice(0, BLOG_TEASER_SIZE).map((post) => post.id));
  for (const category of categories) {
    rest
      .filter((post) => post.category.id === category.id)
      .slice(0, BLOG_TEASER_SIZE)
      .forEach((post) => keep.add(post.id));
  }
  const gridPosts = rest.filter((post) => keep.has(post.id));

  return (
    <main className='w-full'>
      <ResourcesHero />
      <SectionDivider />
      <Featured posts={featured} />
      <SectionDivider />
      <FreeTools />
      <SectionDivider />
      <BlogSection posts={gridPosts} categories={categories} />
      <SectionDivider />
      <RevenueSeries />
      <SectionDivider />
      <MetricsCheatSheet />
      <SectionDivider />
      <GoDeeper />
      <SectionDivider />
      <CustomerStories />
      <SectionDivider />
      <HelpCentre />
    </main>
  );
}
