import { defineField, defineType } from "sanity"
import { PresentationIcon } from "@sanity/icons/Presentation"
import { imagePositionField, isDarkField } from "../fields"

export const heroBasic = defineType({
  name: "heroBasic",
  title: "Hero",
  type: "object",
  icon: PresentationIcon,
  fields: [
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
    }),
    defineField({ name: "text", type: "richText" }),
    defineField({ name: "image", type: "imageWithAlt" }),
    imagePositionField,
    isDarkField,
  ],
  preview: {
    select: { title: "headingBlock.heading", media: "image" },
    prepare: ({ title, media }) => ({
      title: title || "Hero",
      subtitle: "Hero",
      media,
    }),
  },
})
