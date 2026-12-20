import { defineField, defineType } from "sanity";

import { RESERVED_POST_SLUGS } from "./reservedSlugs";

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "card", title: "Card & cover" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "content",
      description: "The web address: bookingjini.com/<slug>. Don't change it after publishing.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule.required().custom((slug) =>
          // Posts share the site root with pages, so page names and redirected paths can't be used
          RESERVED_POST_SLUGS.includes((slug?.current ?? "").toLowerCase())
            ? `“${slug?.current}” is already a page on the site. Pick another slug.`
            : true
        ),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      group: "content",
      description: "One or two sentences shown on cards and under the title.",
      validation: (rule) => rule.required().max(220),
    }),
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "category" }],
      group: "content",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "author", type: "reference", to: [{ type: "author" }], group: "content" }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "datetime",
      group: "content",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "body", type: "blockContent", group: "content" }),

    defineField({
      name: "featured",
      type: "boolean",
      group: "card",
      description: "Show in the Featured block at the top of Resources (newest 3 featured posts).",
      initialValue: false,
    }),
    defineField({
      name: "coverLabel",
      title: "Cover word",
      type: "string",
      group: "card",
      description: "Short word shown on the coloured card cover when there's no cover image, e.g. “OTA”.",
      validation: (rule) => rule.max(16).warning("Keep it short so it fits on the card."),
    }),
    defineField({
      name: "coverTone",
      title: "Cover colour",
      type: "string",
      group: "card",
      options: {
        list: [
          { title: "Orange", value: "orange" },
          { title: "Peach", value: "peach" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "orange",
    }),
    defineField({
      name: "coverImage",
      type: "image",
      group: "card",
      description: "Optional. Replaces the coloured cover when set.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          validation: (rule) =>
            rule.custom((alt, context) => {
              const parent = context.parent as { asset?: unknown } | undefined;
              return parent?.asset && !alt ? "Alt text is required when an image is set." : true;
            }),
        }),
      ],
    }),

    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  orderings: [
    { title: "Newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "title", category: "category.title", date: "publishedAt", media: "coverImage" },
    prepare: ({ title, category, date, media }) => ({
      title,
      subtitle: [category, date?.slice(0, 10)].filter(Boolean).join(" · "),
      media,
    }),
  },
});
