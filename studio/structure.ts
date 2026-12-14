import { CaseIcon } from "@sanity/icons/Case"
import { orderableDocumentListDeskItem } from "@sanity/orderable-document-list"
import type { StructureResolver } from "sanity/structure"

export const structure: StructureResolver = (S, context) =>
  S.list()
    .title("Content")
    .items([
      S.listItem().singleton("siteSettings").title("Site settings"),
      S.divider(),
      S.documentTypeListItem("page").title("Pages"),
      S.documentTypeListItem("service").title("Services"),
      orderableDocumentListDeskItem({
        type: "caseStudy",
        title: "Case studies",
        icon: CaseIcon,
        S,
        context,
      }),
      S.documentTypeListItem("caseStudyCategory").title(
        "Case study categories"
      ),
    ])
