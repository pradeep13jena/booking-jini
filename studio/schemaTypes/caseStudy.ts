import { defineArrayMember, defineField, defineType } from "sanity";

// Products a story can tag. Values are the labels shown on the site, so adding
// one here is all it takes (no website change needed).
const PRODUCTS = [
  "Booking Engine",
  "Channel Manager",
  "PMS Integration",
  "Payment Links",
  "CRM",
  "Hotel Website",
  "Revenue Management",
  "Metasearch",
];

// Customer story: a card on /customer-case-studies and a full page at
// /customer-case-studies/<slug>. Newest published date shows first.
export const caseStudy = defineType({
  name: "caseStudy",
  title: "Customer story",
  type: "document",
  groups: [
    { name: "card", title: "Card", default: true },
    { name: "story", title: "Full story" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "hotelName",
      type: "string",
      group: "card",
      description: "e.g. “Hotel Ramayana”. Used in the Studio list and as image alt text.",
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: "title",
      type: "string",
      group: "card",
      description: "The headline on the card, e.g. “Hotel Ramayana grows from its first booking to ₹9 crore…”.",
      validation: (rule) => rule.required().max(110),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "card",
      description: "The web address: /customer-case-studies/<slug>. Don't change it after publishing.",
      options: { source: "hotelName", maxLength: 96 },
      validation: (rule) =>
        rule.required().custom((slug) =>
          // /customer-case-studies/page/N is the pagination route
          slug?.current === "page" ? "“page” is reserved. Pick another slug." : true
        ),
    }),
    defineField({
      name: "hotelType",
      type: "string",
      group: "card",
      description: "e.g. “4-star hotel”, “3-star resort”.",
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: "location",
      type: "string",
      group: "card",
      description: "City, State. Shown in the pill on the cover, e.g. “Ayodhya, Uttar Pradesh”.",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "propertySize",
      type: "string",
      group: "card",
      description: "e.g. “80+ keys”, “23 rooms”.",
      validation: (rule) => rule.max(20),
    }),
    defineField({
      name: "coverImage",
      type: "image",
      group: "card",
      description: "Optional. A wide photo of the property (at least 1600px wide). Without one, a neutral gradient shows.",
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
    defineField({
      name: "stats",
      title: "Result numbers",
      type: "array",
      group: "card",
      description: "Exactly three, shown in a row under the cover.",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          fields: [
            defineField({
              name: "value",
              type: "string",
              description: "The number, e.g. “₹9 ”, “10,771”, “2–3”.",
              validation: (rule) => rule.required().max(12),
            }),
            defineField({
              name: "accent",
              type: "string",
              description: "Optional orange tail, e.g. “Cr”, “%”, “+”, “ rooms”.",
              validation: (rule) => rule.max(10),
            }),
            defineField({
              name: "label",
              type: "string",
              description: "What the number means, e.g. “revenue in the first financial year”.",
              validation: (rule) => rule.required().max(80),
            }),
          ],
          preview: {
            select: { value: "value", accent: "accent", label: "label" },
            prepare: ({ value, accent, label }) => ({ title: `${value ?? ""}${accent ?? ""}`, subtitle: label }),
          },
        }),
      ],
      validation: (rule) => rule.required().length(3),
    }),
    defineField({
      name: "summaryHeading",
      type: "string",
      group: "card",
      description: "Short heading above the summary, e.g. “Starting from zero”.",
      validation: (rule) => rule.required().max(50),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 5,
      group: "card",
      description: "The paragraph on the card. Also used as the Google description unless SEO is set.",
      validation: (rule) => rule.required().max(500),
    }),
    defineField({
      name: "products",
      type: "array",
      group: "card",
      of: [defineArrayMember({ type: "string" })],
      options: { list: PRODUCTS.map((value) => ({ title: value, value })), layout: "grid" },
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: "ctaText",
      title: "Demo box text",
      type: "string",
      group: "card",
      description: "Line in the dark box above “Get a Demo”, e.g. “Opening a new hotel? Let's build your success story together.”",
      validation: (rule) => rule.required().max(90),
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "datetime",
      group: "card",
      description: "Sets the order on the site: newest first.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),

    defineField({ name: "body", title: "Full story", type: "blockContent", group: "story" }),
    defineField({ name: "seo", type: "seo", group: "seo" }),
  ],
  orderings: [
    { title: "Newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: { title: "hotelName", location: "location", date: "publishedAt", media: "coverImage" },
    prepare: ({ title, location, date, media }) => ({
      title,
      subtitle: [location, date?.slice(0, 10)].filter(Boolean).join(" · "),
      media,
    }),
  },
});
