import Link from "next/link";
import { LuArrowUpRight, LuChevronRight } from "react-icons/lu";

import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { STORIES } from "./data";

export function CustomerStories() {
  return (
    <section id="stories" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading badge="Customer stories" title="Learn from hotels like yours" align="left" />
          <Reveal>
            <Link
              href="/customer-case-studies"
              className="inline-flex items-center gap-1 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#1E0D01] transition-colors duration-300 hover:text-primary"
            >
              All customer stories <LuChevronRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STORIES.map((story, i) => (
            <Reveal as="li" key={story.label} index={i}>
              <Link
                href={story.href}
                className="group flex h-full flex-col rounded-3xl bg-white p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(30,13,1,0.08)]"
              >
                <div className="flex-1 px-3 pt-4 pb-6">
                  <p className="font-heading text-4xl font-medium sm:text-5xl tracking-tight text-[#1E0D01]">
                    {story.value}
                    <span className="text-primary">{story.accent}</span>
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#1E0D01]/60">{story.label}</p>
                </div>
                <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#F7F3EF] py-2 pr-2 pl-3 text-xs font-medium text-[#1E0D01]/80">
                  {story.source}
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:rotate-45">
                    <LuArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
