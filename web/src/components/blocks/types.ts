import type { PageQueryResult } from "@/sanity.types"

export type Block = NonNullable<NonNullable<PageQueryResult>["blocks"]>[number]

export type BlockType = Block["_type"]

// The fields of one block type, as the page query returns them:
// `function Banner1({ headingBlock, button }: BlockProps<"banner1">)`
export type BlockProps<T extends BlockType> = Extract<Block, { _type: T }>
