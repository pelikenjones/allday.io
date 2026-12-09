import { defineArrayMember, defineField, defineType } from "sanity"
import { WrenchIcon } from "@sanity/icons/Wrench"

export const servicesBlock = defineType({
  name: "servicesBlock",
  title: "Services",
  type: "object",
  icon: WrenchIcon,
  fields: [
    defineField({
      name: "headingBlock",
      title: "Heading",
      type: "headingBlock",
    }),
    defineField({
      name: "services",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({ name: "button", type: "button" }),
  ],
  preview: {
    select: { title: "headingBlock.heading", services: "services" },
    prepare: ({ title, services }) => ({
      title: title || "Services",
      subtitle: `Services · ${services?.length ?? 0}`,
    }),
  },
})
