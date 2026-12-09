import { defineField, defineType } from "sanity"
import { WrenchIcon } from "@sanity/icons/Wrench"
import {
  blocksField,
  pageGroups,
  pathField,
  seoField,
  titleField,
} from "../fields"

export const service = defineType({
  name: "service",
  type: "document",
  icon: WrenchIcon,
  groups: pageGroups,
  fields: [
    titleField,
    pathField("services"),
    defineField({
      name: "image",
      type: "imageWithAlt",
      group: "content",
      description: "Shown on the service's card in services blocks.",
    }),
    blocksField,
    seoField,
  ],
  preview: {
    select: { title: "title", slug: "slug.current", media: "image" },
    prepare: ({ title, slug, media }) => ({
      title,
      subtitle: slug && `/${slug}`,
      media,
    }),
  },
})
