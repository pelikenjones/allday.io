import { defineArrayMember, defineField, defineType } from "sanity"
import { CommentIcon } from "@sanity/icons/Comment"

export const reviewsBlock = defineType({
  name: "reviewsBlock",
  title: "Reviews",
  type: "object",
  icon: CommentIcon,
  fields: [
    defineField({
      name: "reviews",
      type: "array",
      of: [defineArrayMember({ type: "review" })],
    }),
    defineField({ name: "button", type: "button" }),
  ],
  preview: {
    select: { quote: "reviews.0.quote", reviews: "reviews" },
    prepare: ({ quote, reviews }) => ({
      title: quote || "Reviews",
      subtitle: `Reviews · ${reviews?.length ?? 0}`,
    }),
  },
})
