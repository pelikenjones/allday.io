import { defineArrayMember, defineField, defineType } from "sanity"
import { HomeIcon } from "@sanity/icons/Home"

export const heroHome = defineType({
  name: "heroHome",
  title: "Home hero",
  type: "object",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "bigText",
      title: "Lead text",
      type: "string",
      description: 'The large opening words, e.g. "We Design".',
    }),
    defineField({
      name: "rotatingText",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      description: "Phrases typed out one after another below the lead text.",
    }),
    defineField({
      name: "timeOnSlide",
      title: "Time per phrase",
      type: "number",
      description: "Milliseconds each rotating phrase stays on screen.",
      initialValue: 1500,
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({ name: "text", type: "richText" }),
    defineField({ name: "imageLeft", title: "Image", type: "imageWithAlt" }),
    defineField({ name: "button", type: "button" }),
  ],
  preview: {
    select: { title: "bigText", phrase: "rotatingText.0", media: "imageLeft" },
    prepare: ({ title, phrase, media }) => ({
      title: [title, phrase].filter(Boolean).join(" ") || "Home hero",
      subtitle: "Home hero",
      media,
    }),
  },
})
