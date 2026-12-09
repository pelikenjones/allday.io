import { defineField, defineType } from "sanity"
import { TextIcon } from "@sanity/icons/Text"

export const headingBlock = defineType({
  name: "headingBlock",
  title: "Heading",
  type: "object",
  icon: TextIcon,
  fields: [
    defineField({
      name: "subHeading",
      title: "Subheading",
      type: "string",
      description: "Small line above the heading.",
    }),
    defineField({ name: "heading", type: "string" }),
  ],
})
