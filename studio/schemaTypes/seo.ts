import { defineField, defineType } from "sanity";

// Optional search-engine overrides; the site falls back to the title and excerpt
export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "SEO title",
      type: "string",
      description: "Shown in Google results. Leave empty to use the post title.",
      validation: (rule) => rule.max(60).warning("Google usually cuts titles after ~60 characters."),
    }),
    defineField({
      name: "description",
      title: "SEO description",
      type: "text",
      rows: 3,
      description: "Leave empty to use the excerpt.",
      validation: (rule) => rule.max(160).warning("Google usually cuts descriptions after ~160 characters."),
    }),
  ],
});
