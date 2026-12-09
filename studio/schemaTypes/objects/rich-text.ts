import { defineArrayMember, defineType } from "sanity"
import { BlockContentIcon } from "@sanity/icons/BlockContent"

export const richText = defineType({
  name: "richText",
  title: "Text",
  type: "array",
  icon: BlockContentIcon,
  of: [
    defineArrayMember({ type: "block" }),
    defineArrayMember({ type: "button" }),
    defineArrayMember({ type: "youtube" }),
  ],
})
