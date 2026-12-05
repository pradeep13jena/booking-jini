import Image from "next/image";
import Link from "next/link";
import { PortableText, type PortableTextComponents } from "@portabletext/react";

import type { BodyImage, PostDetail } from "@/lib/content/types";

// Styling for rich text written in Sanity Studio. Editors control content;
// layout and typography come from here.
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-5 text-base leading-relaxed text-[#1E0D01]/75 md:text-lg">{children}</p>,
    h2: ({ children }) => (
      <h2 className="mt-12 font-heading text-2xl font-medium tracking-tight text-[#1E0D01] md:text-3xl">{children}</h2>
    ),
    h3: ({ children }) => <h3 className="mt-8 font-heading text-xl font-medium text-[#1E0D01]">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="mt-8 border-l-4 border-primary bg-white py-4 pr-4 pl-5 font-heading text-xl leading-snug text-[#1E0D01]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6 text-[#1E0D01]/75 marker:text-primary">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-[#1E0D01]/75 marker:text-primary">{children}</ol>,
  },
  listItem: ({ children }) => <li className="pl-1 text-base leading-relaxed md:text-lg">{children}</li>,
  marks: {
    strong: ({ children }) => <strong className="font-semibold text-[#1E0D01]">{children}</strong>,
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href);
      return external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-primary underline underline-offset-2">
          {children}
        </a>
      ) : (
        <Link href={href} className="font-medium text-primary underline underline-offset-2">
          {children}
        </Link>
      );
    },
  },
  types: {
    image: ({ value }: { value: BodyImage }) =>
      value.url ? (
        <figure className="mt-8">
          <Image
            src={value.url}
            alt={value.alt ?? ""}
            width={value.width}
            height={value.height}
            sizes="(min-width: 768px) 720px, 100vw"
            className="w-full rounded-2xl"
          />
          {value.caption && <figcaption className="mt-2 text-center text-xs text-[#1E0D01]/50">{value.caption}</figcaption>}
        </figure>
      ) : null,
  },
};

export function PortableTextBody({ value }: { value: NonNullable<PostDetail["body"]> }) {
  return <PortableText value={value} components={components} />;
}
