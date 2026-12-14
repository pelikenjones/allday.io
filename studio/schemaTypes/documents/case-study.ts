import { defineField, defineType } from "sanity"
import { CaseIcon } from "@sanity/icons/Case"
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list"
import {
  blocksField,
  pageGroups,
  pathField,
  seoField,
  titleField,
} from "../fields"

export const caseStudy = defineType({
  name: "caseStudy",
  type: "document",
  icon: CaseIcon,
  groups: pageGroups,
  // Set by dragging in the Case studies list. Decides which case study the
  // previous and next links on a case study page lead to.
  orderings: [orderRankOrdering],
  fields: [
    orderRankField({ type: "caseStudy" }),
    titleField,
    pathField("work"),
    defineField({
      name: "projectType",
      type: "string",
      group: "content",
      description: "What we did, shown under the title. E.g. Website Design",
    }),
    defineField({
      name: "category",
      type: "reference",
      group: "content",
      to: [{ type: "caseStudyCategory" }],
    }),
    defineField({
      name: "excerpt",
      title: "Short description",
      type: "string",
      group: "content",
      description:
        "Shown wherever the case study is previewed, e.g. on the home page.",
    }),
    defineField({
      name: "summary",
      type: "richText",
      group: "content",
    }),
    defineField({
      name: "color",
      title: "Brand colour",
      type: "color",
      group: "content",
      description: "Themes the case study page and its cards.",
      options: { disableAlpha: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      type: "imageWithAlt",
      group: "content",
      description: "Shown on the case study's card in case studies blocks.",
    }),
    blocksField,
    seoField,
  ],
  preview: {
    select: { title: "title", subtitle: "projectType", media: "image" },
  },
})
