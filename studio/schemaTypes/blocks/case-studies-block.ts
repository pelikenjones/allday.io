import { defineArrayMember, defineField, defineType } from "sanity"
import { CaseIcon } from "@sanity/icons/Case"
import { isDarkField } from "../fields"

const layouts = [
  { title: "Blocks with background image", value: "fullBlock" },
  { title: "Coloured rows", value: "row" },
]

export const caseStudiesBlock = defineType({
  name: "caseStudiesBlock",
  title: "Case studies",
  type: "object",
  icon: CaseIcon,
  fields: [
    defineField({
      name: "layout",
      type: "string",
      options: { list: layouts, layout: "radio" },
      initialValue: "fullBlock",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
    }),
    defineField({
      name: "caseStudies",
      type: "array",
      of: [
        defineArrayMember({ type: "reference", to: [{ type: "caseStudy" }] }),
      ],
      validation: (rule) => rule.unique(),
    }),
    defineField({ name: "button", type: "button" }),
    isDarkField,
  ],
  preview: {
    select: {
      title: "headingBlock.heading",
      layout: "layout",
      caseStudies: "caseStudies",
    },
    prepare: ({ title, layout, caseStudies }) => ({
      title: title || "Case studies",
      subtitle: [
        "Case studies",
        layouts.find((option) => option.value === layout)?.title,
        caseStudies?.length ?? 0,
      ]
        .filter((part) => part !== undefined)
        .join(" · "),
    }),
  },
})
