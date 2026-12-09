import { defineField, defineType } from "sanity"
import { DoubleQuoteIcon } from "@sanity/icons/DoubleQuote"

export const review = defineType({
  name: "review",
  type: "object",
  icon: DoubleQuoteIcon,
  fields: [
    defineField({ name: "quote", type: "string" }),
    defineField({ name: "reviewer", type: "string" }),
    defineField({ name: "company", type: "string" }),
  ],
  preview: {
    select: { title: "quote", subtitle: "reviewer" },
  },
})
