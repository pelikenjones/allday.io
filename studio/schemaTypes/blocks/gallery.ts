import { defineArrayMember, defineField, defineType } from "sanity"
import { ImagesIcon } from "@sanity/icons/Images"

export const gallery = defineType({
  name: "gallery",
  type: "object",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      description:
        "For finding the block in the studio. Not shown on the site.",
    }),
    defineField({
      name: "image",
      title: "Images",
      type: "array",
      of: [defineArrayMember({ type: "imageWithAlt" })],
      options: { layout: "grid" },
    }),
  ],
  preview: {
    select: { title: "title", images: "image", media: "image.0" },
    prepare: ({ title, images, media }) => ({
      title: title || "Gallery",
      subtitle: `Gallery · ${images?.length ?? 0}`,
      media,
    }),
  },
})
