import Link from "next/link";
import { LuArrowLeft } from "react-icons/lu";

import { SectionDivider } from "@/components/layout/SectionDivider";
import { PostCard, PostCover, PostMeta } from "@/components/reusable/PostCard";
import { PortableTextBody } from "@/components/reusable/PortableTextBody";
import { Reveal } from "@/components/reusable/Reveal";
import type { PostDetail } from "@/lib/content/types";

// Shared article template. Blog uses it now; case studies can reuse it
// later by passing their own header extras (stats bar, product chips).
export function ArticleDetail({ post }: { post: PostDetail }) {
  return (
    <main className="w-full">
      <article>
        <header className="container px-6 pt-14 pb-10 md:pt-20">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E0D01]/60 transition-colors hover:text-primary"
            >
              <LuArrowLeft className="h-4 w-4" />
              All articles
            </Link>
            <PostMeta post={post} className="mt-8" />
            <h1 className="mt-3 font-heading text-4xl leading-[1.1] font-medium tracking-tight text-[#1E0D01] md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#1E0D01]/60 md:text-lg">{post.excerpt}</p>
            {post.author && <p className="mt-6 text-sm font-medium text-[#1E0D01]">By {post.author.name}</p>}
          </div>

          <PostCover
            cover={post.cover}
            className="mx-auto mt-10 aspect-video max-w-5xl rounded-3xl p-6 sm:aspect-[21/9] md:p-10"
            labelClassName="text-5xl md:text-8xl"
          />
        </header>

        <div className="container px-6 pb-14 md:pb-20">
          <div className="mx-auto max-w-3xl break-words">{post.body && <PortableTextBody value={post.body} />}</div>
        </div>
      </article>

      {post.related.length > 0 && (
        <>
          <SectionDivider />
          <section className="container px-6 py-12 md:py-16 lg:py-20">
            <h2 className="font-heading text-3xl font-medium tracking-tight text-[#1E0D01] md:text-4xl">Keep reading</h2>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {post.related.map((related, i) => (
                <Reveal as="li" key={related.id} index={i}>
                  <PostCard post={related} />
                </Reveal>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
