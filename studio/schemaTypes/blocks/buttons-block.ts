import { defineArrayMember, defineField, defineType } from "sanity"
import { BoltIcon } from "@sanity/icons/Bolt"
import { isDarkField } from "../fields"

export const buttonsBlock = defineType({
  name: "buttonsBlock",
  title: "Buttons",
  type: "object",
  icon: BoltIcon,
  fields: [
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
      description: "Optional.",
    }),
    defineField({
      name: "buttons",
      type: "array",
      of: [defineArrayMember({ type: "button" })],
      validation: (rule) => rule.min(1),
    }),
    isDarkField,
  ],
  preview: {
    select: {
      first: "buttons.0.text",
      second: "buttons.1.text",
      third: "buttons.2.text",
    },
    prepare: ({ first, second, third }) => ({
      title: [first, second, third].filter(Boolean).join(", ") || "Buttons",
      subtitle: "Buttons",
    }),
  },
})
