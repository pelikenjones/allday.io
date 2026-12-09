import { defineType } from "sanity"
import { DocumentIcon } from "@sanity/icons/Document"
import {
  blocksField,
  pageGroups,
  pathField,
  seoField,
  titleField,
} from "../fields"

export const page = defineType({
  name: "page",
  type: "document",
  icon: DocumentIcon,
  groups: pageGroups,
  fields: [titleField, pathField(), blocksField, seoField],
  preview: {
    select: { title: "title", slug: "slug.current" },
    prepare: ({ title, slug }) => ({
      title,
      subtitle: slug && `/${slug}`,
    }),
  },
})
