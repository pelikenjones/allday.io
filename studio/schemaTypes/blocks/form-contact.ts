import { defineField, defineType } from "sanity"
import { EnvelopeIcon } from "@sanity/icons/Envelope"

export const formContact = defineType({
  name: "formContact",
  title: "Contact form",
  type: "object",
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: "text",
      type: "string",
      description: "Shown above the form.",
    }),
    defineField({
      name: "redirectLocation",
      title: "Redirect after sending",
      type: "slug",
      deprecated: {
        reason: "Not used. The form shows a message in place instead.",
      },
    }),
    defineField({
      name: "sidebarText",
      type: "richText",
      description: "The sidebar is hidden when this is empty.",
    }),
  ],
  preview: {
    select: { subtitle: "text" },
    prepare: ({ subtitle }) => ({ title: "Contact form", subtitle }),
  },
})
