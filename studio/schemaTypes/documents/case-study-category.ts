import { defineField, defineType } from "sanity"
import { TagIcon } from "@sanity/icons/Tag"

export const caseStudyCategory = defineType({
  name: "caseStudyCategory",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      type: "richText",
    }),
  ],
  preview: {
    select: { title: "name" },
  },
})
