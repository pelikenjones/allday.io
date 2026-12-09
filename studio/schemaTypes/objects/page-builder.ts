import { defineArrayMember, defineType } from "sanity"

const groups = [
  { name: "heroes", title: "Heroes", of: ["heroHome", "heroBasic"] },
  {
    name: "text",
    title: "Text",
    of: ["textBlockWithImage", "textBlockQuarters", "twoPanelText", "steps"],
  },
  {
    name: "showcase",
    title: "Showcase",
    of: [
      "servicesBlock",
      "caseStudiesBlock",
      "gallery",
      "logoGrid",
      "reviewsBlock",
    ],
  },
  {
    name: "calls",
    title: "Calls to action",
    of: ["banner1", "banner2", "buttonsBlock", "formContact"],
  },
]

export const pageBuilder = defineType({
  name: "pageBuilder",
  title: "Blocks",
  type: "array",
  of: groups.flatMap((group) =>
    group.of.map((type) => defineArrayMember({ type }))
  ),
  options: {
    insertMenu: { filter: true, groups },
  },
})
