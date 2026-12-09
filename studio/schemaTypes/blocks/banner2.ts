import { defineField, defineType } from "sanity"
import { LaunchIcon } from "@sanity/icons/Launch"

export const banner2 = defineType({
  name: "banner2",
  title: "Banner",
  type: "object",
  icon: LaunchIcon,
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
    prepare: ({ title }) => ({ title: title || "Banner", subtitle: "Banner" }),
  },
})
