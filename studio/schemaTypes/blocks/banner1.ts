import { defineField, defineType } from "sanity"
import { LemonIcon } from "@sanity/icons/Lemon"

export const banner1 = defineType({
  name: "banner1",
  title: "Banner with pineapple",
  type: "object",
  icon: LemonIcon,
  fields: [
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
    }),
    defineField({ name: "description", type: "string" }),
    defineField({ name: "button", type: "button" }),
  ],
  preview: {
    select: { title: "headingBlock.heading" },
    prepare: ({ title }) => ({
      title: title || "Banner with pineapple",
      subtitle: "Banner with pineapple",
    }),
  },
})
