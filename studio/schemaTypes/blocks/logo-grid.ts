import { defineArrayMember, defineField, defineType } from "sanity"
import { ThLargeIcon } from "@sanity/icons/ThLarge"
import { isDarkField } from "../fields"

export const logoGrid = defineType({
  name: "logoGrid",
  type: "object",
  icon: ThLargeIcon,
  fields: [
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
    }),
    defineField({
      name: "logos",
      type: "array",
      of: [defineArrayMember({ type: "logo" })],
    }),
    defineField({
      name: "columns",
      type: "number",
      validation: (rule) => rule.integer().min(1).max(8),
    }),
    defineField({
      name: "rows",
      type: "number",
      validation: (rule) => rule.integer().min(1),
    }),
    defineField({
      name: "convertToBW",
      title: "Black and white",
      type: "boolean",
      description: "Show the logos in greyscale.",
      initialValue: false,
    }),
    isDarkField,
    defineField({ name: "button", type: "button" }),
  ],
  preview: {
    select: {
      title: "headingBlock.heading",
      logos: "logos",
      media: "logos.0.image",
    },
    prepare: ({ title, logos, media }) => ({
      title: title || "Logo grid",
      subtitle: `Logo grid · ${logos?.length ?? 0}`,
      media,
    }),
  },
})
