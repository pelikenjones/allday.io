import { defineField, defineType } from "sanity"
import { SplitHorizontalIcon } from "@sanity/icons/SplitHorizontal"
import { isDarkField } from "../fields"

export const twoPanelText = defineType({
  name: "twoPanelText",
  title: "Text in two columns",
  type: "object",
  icon: SplitHorizontalIcon,
  fields: [
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
    }),
    defineField({ name: "leftText", type: "richText" }),
    defineField({ name: "rightText", type: "richText" }),
    isDarkField,
  ],
  preview: {
    select: {
      heading: "headingBlock.heading",
      text: "leftText.0.children.0.text",
    },
    prepare: ({ heading, text }) => ({
      title: heading || text || "Text in two columns",
      subtitle: "Text in two columns",
    }),
  },
})
