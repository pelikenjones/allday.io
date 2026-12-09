import { defineField, defineType } from "sanity"
import { ClipboardImageIcon } from "@sanity/icons/ClipboardImage"
import { imagePositionField, isDarkField } from "../fields"

export const textBlockWithImage = defineType({
  name: "textBlockWithImage",
  title: "Text with media",
  type: "object",
  icon: ClipboardImageIcon,
  fieldsets: [{ name: "media", title: "Media (optional)" }],
  fields: [
    defineField({ name: "text", type: "richText" }),
    defineField({ name: "image", type: "imageWithAlt", fieldset: "media" }),
    defineField({ name: "video", type: "youtube", fieldset: "media" }),
    { ...imagePositionField, fieldset: "media" },
    isDarkField,
  ],
  preview: {
    select: { title: "text.0.children.0.text", media: "image" },
    prepare: ({ title, media }) => ({
      title: title || "Text with media",
      subtitle: "Text with media",
      media,
    }),
  },
})
