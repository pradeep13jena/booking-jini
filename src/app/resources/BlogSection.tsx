"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { PostCard } from "@/components/reusable/PostCard";
import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import { blogPageHref } from "@/lib/content/format";
import type { Category, Post } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { BLOG_TEASER_SIZE } from "./data";

const ALL = "all";

// Teaser of the latest articles. Tabs switch instantly in the browser over the
// small set the server sends (the newest few per category); "View all" goes to
// the paginated archive at /blog or /blog/category/<slug>.
export function BlogSection({ posts, categories }: { posts: Post[]; categories: Category[] }) {
  const [category, setCategory] = useState<string>(ALL);

  // Only offer tabs for categories that have posts in this grid
  const tabs = useMemo(
    () => categories.filter((c) => posts.some((post) => post.category.id === c.id)),
    [categories, posts]
  );

  const visible = useMemo(
    () => posts.filter((post) => category === ALL || post.category.id === category).slice(0, BLOG_TEASER_SIZE),
    [posts, category]
  );

  const active = tabs.find((tab) => tab.id === category);

  return (
    <section id="blog" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading badge="Blog" title="Latest from the blog" align="left" />

          <div role="group" aria-label="Filter by category" className="flex max-w-full gap-1 self-start overflow-x-auto rounded-full bg-white p-1 [scrollbar-width:none] md:self-auto lg:flex-wrap [&::-webkit-scrollbar]:hidden">
            {[{ id: ALL, title: "All" }, ...tabs].map((tab) => {
              const selected = tab.id === category;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCategory(tab.id)}
                  className={cn(
                    "shrink-0 rounded-full px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-300 lg:py-1.5",
                    selected ? "bg-[#1E0D01] text-white" : "text-[#1E0D01]/70 hover:text-[#1E0D01]"
                  )}
                >
                  {tab.title}
                </button>
              );
            })}
          </div>
        </div>

        {visible.length > 0 ? (
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((post, i) => (
              <Reveal as="li" key={post.id} index={i % 3}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <p className="mt-8 rounded-3xl bg-white p-10 text-center text-sm text-[#1E0D01]/60">No articles yet.</p>
        )}

        <div className="mt-8 flex justify-center">
          <Link
            href={blogPageHref(1, active?.slug)}
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#1E0D01]/20 bg-white px-6 py-2.5 text-sm font-medium text-[#1E0D01] transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            {active ? `View all ${active.title} articles` : "View all articles"}
            <LuArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
