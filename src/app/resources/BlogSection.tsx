"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { LuX } from "react-icons/lu";

import { PostCard } from "@/components/reusable/PostCard";
import { Reveal } from "@/components/reusable/Reveal";
import { SectionHeading } from "@/components/reusable/SectionHeading";
import type { Category, Post } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 9;
const ALL = "all";

// Filtering runs in the browser over the posts the server passed in.
// With Sanity this can stay as-is for ~100 posts; move to a GROQ match on ?q= if the list grows large.
function matches(post: Post, q: string) {
  const haystack = `${post.title} ${post.excerpt} ${post.category.title}`.toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

export function BlogSection({ posts, categories }: { posts: Post[]; categories: Category[] }) {
  const q = (useSearchParams().get("q") ?? "").trim();
  const [category, setCategory] = useState<string>(ALL);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Only offer tabs for categories that have posts in this grid
  const tabs = useMemo(
    () => categories.filter((c) => posts.some((post) => post.category.id === c.id)),
    [categories, posts]
  );

  const filtered = useMemo(
    () =>
      posts.filter(
        (post) => (category === ALL || post.category.id === category) && (!q || matches(post, q))
      ),
    [posts, category, q]
  );

  function selectCategory(id: string) {
    setCategory(id);
    setVisible(PAGE_SIZE);
  }

  return (
    <section id="blog" className="w-full scroll-mt-24">
      <div className="container px-6 py-16 md:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading badge="Blog" title="Latest from the blog" align="left" />

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1 self-start rounded-full bg-white p-1 md:self-auto">
            {[{ id: ALL, title: "All" }, ...tabs].map((tab) => {
              const active = tab.id === category;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectCategory(tab.id)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-300",
                    active ? "bg-[#1E0D01] text-white" : "text-[#1E0D01]/70 hover:text-[#1E0D01]"
                  )}
                >
                  {tab.title}
                </button>
              );
            })}
          </div>
        </div>

        {q && (
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-[#1E0D01]/70">
            {filtered.length} {filtered.length === 1 ? "result" : "results"} for
            <span className="font-medium text-[#1E0D01]">“{q}”</span>
            <Link
              href="/resources#blog"
              scroll={false}
              className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#1E0D01] hover:text-primary"
            >
              <LuX aria-hidden className="h-3 w-3" />
              Clear search
            </Link>
          </div>
        )}

        {filtered.length > 0 ? (
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.slice(0, visible).map((post, i) => (
              <Reveal as="li" key={post.id} index={i % 3}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <p className="mt-8 rounded-3xl bg-white p-10 text-center text-sm text-[#1E0D01]/60">
            No articles match yet. Try a different word or category.
          </p>
        )}

        {filtered.length > visible && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setVisible((n) => n + PAGE_SIZE)}
              className="rounded-full border border-[#1E0D01]/20 bg-white px-6 py-2.5 text-sm font-medium text-[#1E0D01] transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              Show more articles
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
