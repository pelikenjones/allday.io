import { defineField } from "sanity"

export const pageGroups = [
  { name: "content", title: "Content", default: true },
  { name: "seo", title: "SEO" },
]

const PATH = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/

function toSegment(input: string) {
  return input
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

// Slugs hold the whole path without slashes at either end ("work/red-ventures"),
// so the generated value gets the section prefix.
export function pathField(prefix?: string) {
  return defineField({
    name: "slug",
    type: "slug",
    group: "content",
    description: prefix
      ? `The page's path, e.g. ${prefix}/example`
      : "The page's path, e.g. locations/tampa",
    options: {
      source: "title",
      slugify: (input: string) =>
        prefix ? `${prefix}/${toSegment(input)}` : toSegment(input),
    },
    validation: (rule) => [
      rule.required(),
      rule.custom(
        (value) =>
          !value?.current ||
          PATH.test(value.current) ||
          "Use lowercase words joined by hyphens, with / between segments and no slash at either end"
      ),
      rule
        .custom(
          (value) =>
            !prefix ||
            !value?.current ||
            value.current.startsWith(`${prefix}/`) ||
            `Pages of this type normally live under ${prefix}/`
        )
        .warning(),
    ],
  })
}

export const titleField = defineField({
  name: "title",
  type: "string",
  group: "content",
  validation: (rule) => rule.required(),
})

export const blocksField = defineField({
  name: "blocks",
  type: "pageBuilder",
  group: "content",
})

export const seoField = defineField({
  name: "seo",
  title: "SEO",
  type: "seo",
  group: "seo",
  validation: (rule) =>
    rule.required().warning("Falls back to the defaults in site settings"),
})

export const isDarkField = defineField({
  name: "isDark",
  title: "Dark theme",
  type: "boolean",
  initialValue: false,
})

export const imagePositionField = defineField({
  name: "imagePosition",
  title: "Media position",
  type: "string",
  options: {
    list: [
      { title: "Left", value: "left" },
      { title: "Right", value: "right" },
      { title: "Center", value: "center" },
      { title: "Full span", value: "fullSpan" },
    ],
    layout: "radio",
    direction: "horizontal",
  },
})
