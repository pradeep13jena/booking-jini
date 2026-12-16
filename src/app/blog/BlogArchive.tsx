import Link from "next/link";
import { LuSearch } from "react-icons/lu";

import { Pagination } from "@/components/reusable/Pagination";
import { PostCard } from "@/components/reusable/PostCard";
import { Reveal } from "@/components/reusable/Reveal";
import { BLOG_PATH, blogPageHref } from "@/lib/content/format";
import type { CategoryWithCount, PostPage } from "@/lib/content/types";
import { cn } from "@/lib/utils";

// Shared layout for /blog, /blog/page/N, /blog/category/<slug>[/page/N] and /blog/search.
// Server-rendered with plain links and a GET form: works without JavaScript and is fully crawlable.
export function BlogArchive({
  title,
  description,
  data,
  categories,
  activeCategory = null,
  query = "",
  hrefFor,
  emptyMessage = "No articles here yet.",
}: {
  title: string;
  description: string;
  data: PostPage;
  categories: CategoryWithCount[];
  activeCategory?: string | null; // category slug; null = "All"
  query?: string; // current search, prefilled in the box
  hrefFor: (page: number) => string; // pagination URLs
  emptyMessage?: string;
}) {
  const tabs = [{ slug: null, title: "All" }, ...categories];
  const searching = query.length > 0;

  return (
    <main className="w-full">
      <section className="container px-6 pt-12 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <span className="inline-flex rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs font-medium text-[#1E0D01]">
              Blog
            </span>
            <h1 className="mt-4 font-heading text-4xl leading-[1.1] font-medium tracking-tight text-[#1E0D01] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#1E0D01]/60 md:text-base">{description}</p>
          </Reveal>

          <form action={`${BLOG_PATH}/search`} method="get" role="search" className="w-full md:max-w-xs">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <div className="flex items-center gap-2 rounded-full bg-white py-1.5 pr-1.5 pl-4 ring-1 ring-black/5 focus-within:ring-primary/40">
              <LuSearch aria-hidden className="h-4 w-4 shrink-0 text-[#1E0D01]/40" />
              <input
                id="blog-search"
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Search articles"
                maxLength={80}
                required
                className="min-w-0 flex-1 bg-transparent text-sm text-[#1E0D01] outline-none placeholder:text-[#1E0D01]/40"
              />
              <button
                type="submit"
                className="rounded-full bg-[#1E0D01] px-4 py-1.5 text-xs font-medium text-white transition-colors duration-300 hover:bg-primary"
              >
                Search
              </button>
            </div>
          </form>
        </div>

        {!searching && (
          <nav aria-label="Blog categories" className="mt-10">
            <ul className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-white p-1 [scrollbar-width:none] sm:inline-flex lg:flex-wrap [&::-webkit-scrollbar]:hidden">
              {tabs.map((tab) => {
                const active = tab.slug === activeCategory;
                return (
                  <li key={tab.slug ?? "all"} className="shrink-0">
                    <Link
                      href={blogPageHref(1, tab.slug)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-300 lg:py-1.5",
                        active ? "bg-[#1E0D01] text-white" : "text-[#1E0D01]/70 hover:text-[#1E0D01]"
                      )}
                    >
                      {tab.title}
                      {"count" in tab && <span className={active ? "text-white/60" : "text-[#1E0D01]/40"}>{tab.count}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {searching && (
          <p className="mt-10 flex flex-wrap items-center gap-2 text-sm text-[#1E0D01]/70">
            {data.total} {data.total === 1 ? "result" : "results"} for
            <span className="font-medium text-[#1E0D01]">“{query}”</span>
            <Link
              href={BLOG_PATH}
              className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#1E0D01] hover:text-primary"
            >
              Clear search
            </Link>
          </p>
        )}

        {data.items.length > 0 ? (
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((post, i) => (
              <Reveal as="li" key={post.id} index={i % 3}>
                <PostCard post={post} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <p className="mt-8 rounded-3xl bg-white p-10 text-center text-sm text-[#1E0D01]/60">{emptyMessage}</p>
        )}

        <div className="mt-8">
          <Pagination
            page={data.page}
            pageCount={data.pageCount}
            hrefFor={hrefFor}
            summary={`Page ${data.page} of ${data.pageCount} · ${data.total} ${searching ? "results" : "articles"}`}
            label="Article pages"
          />
        </div>
      </section>
    </main>
  );
}
