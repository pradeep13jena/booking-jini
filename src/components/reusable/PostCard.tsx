import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";

import { formatPostDate, postHref } from "@/lib/content/format";
import type { Cover, Post } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const TONES = {
  orange: "bg-primary text-white",
  peach: "bg-[#FDE6D6] text-[#1E0D01]",
} as const;

// Coloured panel with a short word, or the cover image when one is set (Sanity coverImage)
export function PostCover({
  cover,
  tag,
  className,
  labelClassName,
  children,
}: {
  cover: Cover;
  tag?: string; // small text in the bottom-right corner, e.g. the category
  className?: string;
  labelClassName?: string;
  children?: ReactNode; // extra overlay, e.g. a "Latest" pill
}) {
  return (
    <div className={cn("relative flex overflow-hidden rounded-2xl p-4", TONES[cover.tone], className)}>
      {cover.image ? (
        <Image src={cover.image.url} alt={cover.image.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
      ) : (
        <span className={cn("mt-auto font-heading text-2xl font-medium leading-none tracking-tight", labelClassName)}>
          {cover.label}
        </span>
      )}
      {tag && <span className="absolute right-4 bottom-4 text-xs font-medium">{tag}</span>}
      {children}
    </div>
  );
}

export function PostMeta({ post, className }: { post: Post; className?: string }) {
  return (
    <p className={cn("text-xs text-[#1E0D01]/50", className)}>
      <span className="font-medium text-primary">{post.category.title}</span> ·{" "}
      <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
    </p>
  );
}

// White card used in the blog grid and the featured side column
export function PostCard({
  post,
  showExcerpt = true,
  coverTag,
  coverClassName = "h-24",
  coverLabelClassName,
  linkLabel = "Read article",
}: {
  post: Post;
  showExcerpt?: boolean;
  coverTag?: string;
  coverClassName?: string;
  coverLabelClassName?: string;
  linkLabel?: string;
}) {
  return (
    <Link
      href={postHref(post)}
      className="group flex h-full flex-col rounded-3xl bg-white p-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(30,13,1,0.08)]"
    >
      <PostCover cover={post.cover} tag={coverTag} className={coverClassName} labelClassName={coverLabelClassName} />
      <div className="flex flex-1 flex-col px-3 pt-4 pb-3">
        <PostMeta post={post} />
        <h3 className="mt-2 font-heading text-lg leading-snug font-medium text-[#1E0D01]">{post.title}</h3>
        {showExcerpt && <p className="mt-2 text-sm leading-relaxed text-[#1E0D01]/60">{post.excerpt}</p>}
        <span className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-primary">
          {linkLabel}
          <LuArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
