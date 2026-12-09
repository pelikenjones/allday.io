import { defineArrayMember, defineField, defineType } from "sanity"
import { SearchIcon } from "@sanity/icons/Search"

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  icon: SearchIcon,
  description: "Empty fields fall back to the defaults in site settings.",
  fields: [
    defineField({
      name: "title",
      title: "Meta title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Meta description",
      type: "text",
      rows: 3,
      validation: (rule) =>
        rule.required().warning("Falls back to the default description"),
    }),
    defineField({
      name: "keywords",
      title: "Meta keywords",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "image",
      title: "Share image",
      type: "image",
      description: "1200 × 630 recommended.",
      validation: (rule) =>
        rule.required().warning("Falls back to the default share image"),
    }),
    defineField({
      name: "index",
      type: "boolean",
      description: "Let search engines index this page.",
      initialValue: true,
    }),
    defineField({
      name: "follow",
      type: "boolean",
      description: "Let search engines follow links on this page.",
      initialValue: true,
    }),
  ],
})
