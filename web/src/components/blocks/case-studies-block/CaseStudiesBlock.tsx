import type { BlockProps } from "../types"
import { CaseStudyBlocks } from "./CaseStudyBlocks"
import { CaseStudyRows } from "./CaseStudyRows"

export type CaseStudiesBlockProps = BlockProps<"caseStudiesBlock"> & {
  // Opens the page, so its first image is above the fold
  isFirst?: boolean
}

export function CaseStudiesBlock(props: CaseStudiesBlockProps) {
  return props.layout === "row" ? (
    <CaseStudyRows {...props} />
  ) : (
    <CaseStudyBlocks {...props} />
  )
}
