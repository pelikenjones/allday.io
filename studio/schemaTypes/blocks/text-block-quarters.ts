import { defineField, defineType } from "sanity"
import { PanelLeftIcon } from "@sanity/icons/PanelLeft"
import { isDarkField } from "../fields"

export const textBlockQuarters = defineType({
  name: "textBlockQuarters",
  title: "Text with side heading",
  type: "object",
  icon: PanelLeftIcon,
  description: "Heading in the first quarter, text in the other three.",
  fields: [
    defineField({ name: "heading", type: "string" }),
    defineField({ name: "text", type: "richText" }),
    isDarkField,
  ],
  preview: {
    select: { title: "heading" },
    prepare: ({ title }) => ({
      title: title || "Text with side heading",
      subtitle: "Text with side heading",
    }),
  },
})
