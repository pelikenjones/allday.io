import { defineArrayMember, defineField, defineType } from "sanity"
import { CogIcon } from "@sanity/icons/Cog"

export const siteSettings = defineType({
  name: "siteSettings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "homePage",
      type: "reference",
      to: [{ type: "page" }],
      description: "The page served at the root of the site.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "navLinks",
      title: "Main navigation",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "page" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "socialMediaHandle",
      title: "Social media handles",
      type: "socialMediaHandles",
    }),
    defineField({
      name: "globalSeo",
      title: "Default SEO",
      type: "globalSeo",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site settings" }),
  },
})
