import type { BlockProps } from "../types"
import { CaseStudyBlocks } from "./CaseStudyBlocks"
import { CaseStudyRows } from "./CaseStudyRows"

export function CaseStudiesBlock(props: BlockProps<"caseStudiesBlock">) {
  return props.layout === "row" ? (
    <CaseStudyRows {...props} />
  ) : (
    <CaseStudyBlocks {...props} />
  )
}
