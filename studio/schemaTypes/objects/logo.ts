import { defineField, defineType } from "sanity"
import { DiamondIcon } from "@sanity/icons/Diamond"

export const logo = defineType({
  name: "logo",
  type: "object",
  icon: DiamondIcon,
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "image",
      type: "imageWithAlt",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "url", media: "image" },
  },
})
