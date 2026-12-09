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
      description: "Path to send people to after they submit the form.",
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
