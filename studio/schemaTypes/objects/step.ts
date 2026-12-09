import { defineField, defineType } from "sanity"
import { OlistIcon } from "@sanity/icons/Olist"

export const step = defineType({
  name: "step",
  type: "object",
  icon: OlistIcon,
  fields: [defineField({ name: "text", type: "richText" })],
  preview: {
    select: { title: "text.0.children.0.text" },
    prepare: ({ title }) => ({ title: title || "Step" }),
  },
})
