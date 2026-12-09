import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem().singleton("siteSettings").title("Site settings"),
      S.divider(),
      S.documentTypeListItem("page").title("Pages"),
      S.documentTypeListItem("service").title("Services"),
      S.documentTypeListItem("caseStudy").title("Case studies"),
      S.documentTypeListItem("caseStudyCategory").title(
        "Case study categories"
      ),
    ])
