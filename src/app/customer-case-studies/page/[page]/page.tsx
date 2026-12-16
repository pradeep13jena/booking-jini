import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { LuArrowLeft } from "react-icons/lu";

import { SectionDivider } from "@/components/layout/SectionDivider";
import { CtaBanner } from "@/components/reusable/CtaBanner";
import { parsePageParam as parsePage } from "@/components/reusable/Pagination";
import { Reveal } from "@/components/reusable/Reveal";
import { getCaseStudyPage } from "@/lib/content/caseStudies";
import { CASE_STUDIES_PATH } from "@/lib/content/format";
import { CustomerStories } from "../../CustomerStories";

type Props = { params: Promise<{ page: string }> };

// Pre-build pages 2..N. Pages added later (more stories) render on first visit.
export async function generateStaticParams() {
  const { pageCount } = await getCaseStudyPage(1);
  return Array.from({ length: Math.max(0, pageCount - 1) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = parsePage((await params).page);
  if (!page) return {};
  return {
    title: `Customer Stories, Page ${page} | Booking Jini`,
    description: `Page ${page} of Bookingjini customer stories: what changed for hotels after they moved to Bookingjini, in their own numbers.`,
  };
}

export default async function CustomerStoriesPage({ params }: Props) {
  const page = parsePage((await params).page);
  if (!page) notFound();
  // Page 1 is the landing page: one URL per page, no duplicate content
  if (page === 1) permanentRedirect(CASE_STUDIES_PATH);

  const data = await getCaseStudyPage(page);
  if (data.items.length === 0) notFound();

  return (
    <main className="w-full">
      <header className="container px-6 pt-12 md:pt-16 lg:pt-20">
        <div className="mx-auto max-w-5xl">
          <Link
            href={CASE_STUDIES_PATH}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E0D01]/60 transition-colors hover:text-primary"
          >
            <LuArrowLeft className="h-4 w-4" />
            Customer case studies
          </Link>
          <Reveal>
            <h1 className="mt-6 font-heading text-4xl leading-[1.1] font-medium tracking-tight text-[#1E0D01] sm:text-5xl">
              Real hotels. <span className="text-primary">Real rupees.</span>
            </h1>
            <p className="mt-3 text-sm text-[#1E0D01]/60 md:text-base">
              Customer stories, page {page} of {data.pageCount}
            </p>
          </Reveal>
        </div>
      </header>

      <CustomerStories data={data} showHeading={false} />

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
