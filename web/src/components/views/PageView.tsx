import { PageBuilder } from "@/components/blocks/PageBuilder"
import type { Block } from "@/components/blocks/types"
import { Wrapper } from "@/components/elements/Wrapper"

// Pages and services. The old page template never rendered reviews blocks.
export function PageView({ blocks }: { blocks: Block[] | null }) {
  return (
    <Wrapper hasGrid noSpace>
      <PageBuilder blocks={blocks} skip={["reviewsBlock"]} />
    </Wrapper>
  )
}
