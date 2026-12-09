import { defineField, defineType } from "sanity"
import { ShareIcon } from "@sanity/icons/Share"

export const socialMediaHandles = defineType({
  name: "socialMediaHandles",
  type: "object",
  icon: ShareIcon,
  description: "Usernames only, without the site's URL.",
  fields: [
    defineField({ name: "twitter", type: "string" }),
    defineField({ name: "instagram", type: "string" }),
    defineField({ name: "facebook", type: "string" }),
    defineField({ name: "linkedIn", title: "LinkedIn", type: "string" }),
    defineField({ name: "dribbble", type: "string" }),
  ],
})
