import { defineField, defineType } from "sanity"
import { PlayIcon } from "@sanity/icons/Play"

export const youtube = defineType({
  name: "youtube",
  title: "YouTube video",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "E.g. https://youtu.be/O-FGqfdCkOM",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
  ],
  preview: {
    select: { subtitle: "url" },
    prepare: ({ subtitle }) => ({ title: "YouTube video", subtitle }),
  },
})
