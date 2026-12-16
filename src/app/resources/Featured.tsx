import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { PostCard, PostCover, PostMeta } from "@/components/reusable/PostCard";
import { Reveal } from "@/components/reusable/Reveal";
import { postHref } from "@/lib/content/format";
import type { Post } from "@/lib/content/types";

// One large dark card for the lead post, two smaller cards beside it
export function Featured({ posts }: { posts: Post[] }) {
  const [lead, ...side] = posts;
  if (!lead) return null;

  return (
    <section id="featured" className="w-full scroll-mt-24">
      <div className="container px-6 py-12 md:py-16 lg:py-20">
        {/* Badge only, no heading in the design; h2 is screen-reader only */}
        <Reveal>
          <span className="inline-flex items-center rounded-full border border-black/10 bg-white/60 px-3 py-1 text-xs font-medium text-[#1E0D01]">
            Featured
          </span>
          <h2 className="sr-only">Featured articles</h2>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-[1.25fr_1fr]">
          <Reveal>
            <Link
              href={postHref(lead)}
              className="group flex h-full flex-col rounded-3xl bg-[#1E0D01] p-2 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(30,13,1,0.25)]"
            >
              <PostCover cover={lead.cover} className="h-52 md:h-56" labelClassName="text-5xl md:text-7xl">
                <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-medium text-primary">
                  Latest
                </span>
              </PostCover>
              <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
                <PostMeta post={lead} className="text-white/60" />
                <h3 className="mt-3 font-heading text-2xl leading-tight font-medium md:text-3xl">{lead.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{lead.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-3 text-sm font-semibold">
                  <span className="flex size-8 items-center justify-center rounded-full bg-primary transition-transform duration-300 group-hover:-rotate-45">
                    <LuArrowRight className="h-4 w-4" />
                  </span>
                  Read article
                </span>
              </div>
            </Link>
          </Reveal>

          {side.length > 0 && (
            <ul className="grid grid-cols-1 gap-3">
              {side.map((post, i) => (
                <Reveal as="li" key={post.id} index={i + 1}>
                  <PostCard
                    post={post}
                    showExcerpt={false}
                    coverTag={post.category.title}
                    coverClassName="h-20"
                    coverLabelClassName="text-4xl"
                    linkLabel="Read"
                  />
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
