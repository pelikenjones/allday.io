import { PageBuilder } from "@/components/blocks/PageBuilder"
import type { Block } from "@/components/blocks/types"
import { ColorWrap } from "@/components/elements/ColorWrap"
import { Wrapper } from "@/components/elements/Wrapper"
import { sanityFetch } from "@/sanity/live"
import { projectNeighbours } from "@/sanity/projectOrder"
import { projectPaginationQuery } from "@/sanity/queries"
import { Pagination } from "./Pagination"

type CaseStudyViewProps = {
  slug: string
  color: string | null
  blocks: Block[] | null
}

// Case studies take their theme from the brand colour, and never rendered steps.
export async function CaseStudyView({
  slug,
  color,
  blocks,
}: CaseStudyViewProps) {
  const { data: pagination } = await sanityFetch({
    query: projectPaginationQuery,
    params: projectNeighbours(slug),
    stega: false,
  })

  return (
    <Wrapper hasGrid noSpace>
      <ColorWrap color={color}>
        <PageBuilder blocks={blocks} skip={["steps"]} />
        <Pagination previous={pagination.previous} next={pagination.next} />
      </ColorWrap>
    </Wrapper>
  )
}
