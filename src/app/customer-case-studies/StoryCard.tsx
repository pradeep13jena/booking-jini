import Image from "next/image";
import Link from "next/link";
import { LuPlus } from "react-icons/lu";

import { AnimatedButton } from "@/components/AnimatedButton";
import { caseStudyHref } from "@/lib/content/format";
import type { CaseStudy } from "@/lib/content/types";
import { cn } from "@/lib/utils";

// Customer story card (list) and the pieces the full-story page reuses.

// Dark cover: photo (or neutral gradient) with eyebrow + headline on top
export function StoryCover({
  story,
  number,
  as: Heading = "h3",
  priority = false,
  className,
}: {
  story: CaseStudy;
  number?: number; // "Story 01" pill; omitted on the full-story page
  as?: "h1" | "h3";
  priority?: boolean;
  className?: string;
}) {
  const eyebrow = [story.hotelType, story.location, story.propertySize].filter(Boolean).join(" · ");

  return (
    <div
      className={cn(
        "relative flex min-h-64 flex-col justify-end overflow-hidden bg-linear-to-b from-[#E9E5E0] via-[#A39A92] to-[#2E2622] p-5 pt-16 sm:p-6 sm:pt-16 md:min-h-80 md:p-8",
        className
      )}
    >
      {story.cover && (
        <>
          <Image
            src={story.cover.url}
            alt={story.cover.alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 1000px, 100vw"
            className="object-cover"
          />
          {/* Keeps the white headline readable on any photo */}
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-black/0 via-black/25 to-[#1E0D01]/90" />
        </>
      )}

      {number !== undefined && (
        <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#1E0D01]">
          Story {String(number).padStart(2, "0")}
        </span>
      )}
      <span className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#1E0D01]/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
        <span aria-hidden className="size-1.5 rounded-full bg-primary" />
        {story.location}
      </span>

      <div className="relative max-w-2xl">
        {eyebrow && <p className="text-[11px] font-semibold tracking-[0.15em] text-[#FFC9A3] uppercase">{eyebrow}</p>}
        <Heading className="mt-3 font-heading text-2xl leading-tight font-medium tracking-tight text-white md:text-4xl">
          {story.title}
        </Heading>
      </div>
    </div>
  );
}

// Row of three result numbers
export function StoryStats({ stats, className }: { stats: CaseStudy["stats"]; className?: string }) {
  return (
    <dl className={cn("grid grid-cols-1 divide-y divide-black/5 sm:grid-cols-3 sm:divide-x sm:divide-y-0", className)}>
      {stats.map((stat, i) => (
        <div key={i} className="flex flex-col-reverse gap-2 px-5 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6">
          <dt className="text-xs leading-snug text-[#1E0D01]/60">{stat.label}</dt>
          <dd className="font-heading text-3xl font-medium tracking-tight text-[#1E0D01] md:text-4xl">
            {stat.value}
            {stat.accent && <span className="text-primary">{stat.accent}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function StoryProducts({ products }: { products: string[] }) {
  return (
    <div>
      <p className="text-[10px] font-semibold tracking-[0.15em] text-[#1E0D01]/50 uppercase">Products</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {products.map((product) => (
          <li key={product} className="rounded-full bg-[#F7F3EF] px-3 py-1.5 text-xs text-[#1E0D01]/80">
            {product}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Dark "Get a Demo" box with an orange glow
export function StoryCta({ text }: { text: string }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#1E0D01] p-5 md:p-6">
      <div aria-hidden className="pointer-events-none absolute -right-12 -bottom-16 size-48 rounded-full bg-primary/40 blur-3xl" />
      <p className="relative text-sm leading-snug font-semibold text-white md:text-base">{text}</p>
      <AnimatedButton
        text="Get a Demo"
        href="/contact"
        colorDirection="left"
        className="relative mt-5 font-semibold shadow-[0_10px_28px_rgba(249,115,22,0.35)]"
      />
    </div>
  );
}

export function StoryCard({ story, number }: { story: CaseStudy; number: number }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white">
      <StoryCover story={story} number={number} />
      <StoryStats stats={story.stats} className="border-b border-black/5" />

      <div className="grid grid-cols-1 gap-8 p-5 sm:p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,300px)] md:gap-12 md:p-8">
        <div>
          <h4 className="font-heading text-xl font-medium text-[#1E0D01]">{story.summaryHeading}</h4>
          <p className="mt-3 text-sm leading-relaxed text-[#1E0D01]/65">{story.summary}</p>
          <Link
            href={caseStudyHref(story)}
            className="group mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary"
          >
            Read the full story
            <span className="sr-only">: {story.hotelName}</span>
            <LuPlus className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
          </Link>
        </div>

        <div className="flex flex-col gap-5">
          {story.products.length > 0 && <StoryProducts products={story.products} />}
          <StoryCta text={story.ctaText} />
        </div>
      </div>
    </article>
  );
}
