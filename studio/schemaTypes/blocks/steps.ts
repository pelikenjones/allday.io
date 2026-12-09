import { defineArrayMember, defineField, defineType } from "sanity"
import { OlistIcon } from "@sanity/icons/Olist"
import { isDarkField } from "../fields"

export const steps = defineType({
  name: "steps",
  type: "object",
  icon: OlistIcon,
  fields: [
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
    }),
    defineField({
      name: "steps",
      type: "array",
      of: [defineArrayMember({ type: "step" })],
    }),
    isDarkField,
    defineField({
      name: "isActive",
      title: "Show on the page",
      type: "boolean",
      description: "Turn off to hide the block without deleting it.",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "headingBlock.heading",
      steps: "steps",
      isActive: "isActive",
    },
    prepare: ({ title, steps, isActive }) => ({
      title: title || "Steps",
      subtitle: [
        `Steps · ${steps?.length ?? 0}`,
        isActive === false && "hidden",
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  },
})
