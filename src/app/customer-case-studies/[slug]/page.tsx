import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft } from "react-icons/lu";

import { SectionDivider } from "@/components/layout/SectionDivider";
import { CtaBanner } from "@/components/reusable/CtaBanner";
import { PortableTextBody } from "@/components/reusable/PortableTextBody";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/content/caseStudies";
import { caseStudiesPageHref } from "@/lib/content/format";
import { StoryCover, StoryCta, StoryProducts, StoryStats } from "../StoryCard";

type Props = { params: Promise<{ slug: string }> };

// Pre-render every published story at build; stories published later render on first visit
export async function generateStaticParams() {
  const slugs = await getCaseStudySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await getCaseStudy((await params).slug);
  if (!story) return {};
  return {
    title: `${story.seo.title ?? story.title} | Booking Jini`,
    description: story.seo.description ?? story.summary,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const story = await getCaseStudy((await params).slug);
  // Unknown slug → 404. Sanity errors are thrown by getCaseStudy and reach the error page instead.
  if (!story) notFound();

  return (
    <main className="w-full">
      <article className="container px-6 pt-12 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-5xl">
          <Link
            href={caseStudiesPageHref(1)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E0D01]/60 transition-colors hover:text-primary"
          >
            <LuArrowLeft className="h-4 w-4" />
            All customer stories
          </Link>

          <div className="mt-8 overflow-hidden rounded-3xl bg-white">
            <StoryCover story={story} as="h1" priority className="md:min-h-96" />
            <StoryStats stats={story.stats} />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <div>
              <p className="font-heading text-xl leading-snug sm:text-2xl font-medium text-[#1E0D01]">{story.summaryHeading}</p>
              <p className="mt-4 text-base leading-relaxed text-[#1E0D01]/75 md:text-lg">{story.summary}</p>
              {story.body && <PortableTextBody value={story.body} />}
            </div>

            <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
              {story.products.length > 0 && <StoryProducts products={story.products} />}
              <StoryCta text={story.ctaText} />
            </aside>
          </div>
        </div>
      </article>

      <SectionDivider />
      <CtaBanner
        variant="dark"
        title="Your hotel could be our next"
        accent="story."
        description="In 20 minutes we'll show you real numbers for your hotel. No obligation."
        secondary={{ text: "Talk to our team", href: "/contact" }}
      />
    </main>
  );
}
