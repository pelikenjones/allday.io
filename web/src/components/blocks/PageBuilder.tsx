import { BlockPlaceholder } from "./BlockPlaceholder"
import type { Block, BlockType } from "./types"

type PageBuilderProps = {
  blocks: Block[] | null
  // Block types this template never rendered on the old site
  skip?: BlockType[]
}

export function PageBuilder({ blocks, skip = [] }: PageBuilderProps) {
  return blocks
    ?.filter((block) => !skip.includes(block._type))
    .map((block) => <PageBlock key={block._key} block={block} />)
}

function PageBlock({ block }: { block: Block }) {
  switch (block._type) {
    // Each built block gets a case here that spreads the block into its
    // component, which takes BlockProps<"thatType">.
    default:
      return <BlockPlaceholder block={block} />
  }
}
