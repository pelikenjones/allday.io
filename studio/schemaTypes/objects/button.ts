import { defineField, defineType } from "sanity"
import { LinkIcon } from "@sanity/icons/Link"

export const button = defineType({
  name: "button",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({ name: "text", type: "string" }),
    defineField({
      name: "link",
      type: "reference",
      to: [{ type: "page" }, { type: "service" }, { type: "caseStudy" }],
      description:
        "A page on this site. Used instead of the URL if both are set.",
    }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      description: "Another site, or a path on this one.",
      validation: (rule) =>
        rule.uri({
          scheme: ["http", "https", "mailto", "tel"],
          allowRelative: true,
        }),
    }),
    defineField({
      name: "openNew",
      title: "Open in a new tab",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "color",
      type: "string",
      description: "Leave empty for the default accent colour.",
      options: {
        list: [
          { title: "Black", value: "black" },
          { title: "White", value: "white" },
          { title: "Seal", value: "seal" },
          { title: "Watermelly", value: "watermelly" },
          { title: "Pulp", value: "pulp" },
          { title: "Aloe", value: "aloe" },
        ],
      },
    }),
    defineField({
      name: "isGhost",
      title: "Ghost button",
      type: "boolean",
      description: "Outline only, no fill.",
      initialValue: false,
    }),
    defineField({
      name: "isOnDark",
      title: "On a dark background",
      type: "boolean",
      initialValue: false,
    }),
  ],
  validation: (rule) =>
    rule
      .custom((value) =>
        value?.link && value.url ? "Set a link or a URL, not both" : true
      )
      .warning(),
  preview: {
    select: { title: "text", page: "link.title", url: "url" },
    prepare: ({ title, page, url }) => ({
      title: title || "Button",
      subtitle: page || url,
    }),
  },
})
