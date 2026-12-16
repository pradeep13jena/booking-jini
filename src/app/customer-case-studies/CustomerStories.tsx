import { LuUsers } from "react-icons/lu";

import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import type { CaseStudyPage } from "@/lib/content/types";
import { caseStudiesPageHref } from "@/lib/content/format";
import { Pagination } from "@/components/reusable/Pagination";
import { StoryCard } from "./StoryCard";

// Story list + pagination. On the landing page it carries its own heading;
// /customer-case-studies/page/N renders its own h1 and passes showHeading={false}.
export function CustomerStories({ data, showHeading = true }: { data: CaseStudyPage; showHeading?: boolean }) {
  if (data.items.length === 0) return null;
  const offset = (data.page - 1) * data.perPage;

  return (
    <section id="stories" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        {showHeading && (
          <SectionHeading
            badge="Customer stories"
            icon={<LuUsers className="h-3.5 w-3.5 text-primary" />}
            title={
              <>
                Real hotels. <span className="text-primary">Real rupees.</span>
              </>
            }
            description="What changed for hotels after they moved to Bookingjini, in their own numbers."
          />
        )}

        <ol className={`mx-auto flex max-w-5xl flex-col gap-6 ${showHeading ? "mt-10" : ""}`}>
          {data.items.map((story, i) => (
            <Reveal as="li" key={story.id}>
              <StoryCard story={story} number={offset + i + 1} />
            </Reveal>
          ))}
        </ol>

        <div className="mx-auto mt-6 max-w-5xl">
          <Pagination
            page={data.page}
            pageCount={data.pageCount}
            hrefFor={caseStudiesPageHref}
            title="More stories"
            summary={`Page ${data.page} of ${data.pageCount} · ${data.total} customer stories`}
            label="Customer story pages"
          />
        </div>
      </div>
    </section>
  );
}
