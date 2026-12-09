import { defineArrayMember, defineField, defineType } from "sanity"
import { EarthGlobeIcon } from "@sanity/icons/EarthGlobe"

export const globalSeo = defineType({
  name: "globalSeo",
  title: "Default SEO",
  type: "object",
  icon: EarthGlobeIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Used when a page has no meta title.",
    }),
    defineField({
      name: "titleBase",
      type: "string",
      description:
        "Second part of the meta title, as in: Page title | Title base",
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      description: "Used when a page has no meta description.",
    }),
    defineField({
      name: "keywords",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      description: "Used when a page has no keywords.",
    }),
    defineField({
      name: "lang",
      title: "Language",
      type: "string",
      description: "Language tag for the html element, e.g. en",
      initialValue: "en",
      validation: (rule) =>
        rule
          .required()
          .regex(/^[a-z]{2,3}(-[A-Z]{2})?$/, { name: "language tag" }),
    }),
    defineField({
      name: "baseUrl",
      title: "Base URL",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "image",
      title: "Share image",
      type: "image",
      description:
        "Used when a page has no share image. 1200 × 630 recommended.",
    }),
  ],
})
