import { Container } from "@/components/elements/Container"
import { Wrapper } from "@/components/elements/Wrapper"
import type { ComponentProps } from "react"
import type { Block, BlockType } from "./types"
import styles from "./BlockPlaceholder.module.css"

type WrapperProps = ComponentProps<typeof Wrapper>

// The section each block sat in on the old site, so pages keep their rhythm
// until the block itself is built.
const wrappers: Record<BlockType, WrapperProps> = {
  heroHome: { hasGrid: true, noSpace: true, theme: "light-pulp" },
  heroBasic: { hasGrid: true },
  banner1: { hasGrid: true, theme: "dark-watermelly" },
  banner2: { hasGrid: true, theme: "dark-watermelly" },
  servicesBlock: { hasGrid: true },
  caseStudiesBlock: { hasGrid: true },
  reviewsBlock: { hasGrid: true },
  gallery: { hasGrid: true, halfSpace: true },
  twoPanelText: { hasGrid: true },
  textBlockQuarters: { hasGrid: true },
  textBlockWithImage: { hasGrid: true },
  logoGrid: { hasGrid: true, noSpaceBottom: true },
  buttonsBlock: { hasGrid: true },
  formContact: { hasGrid: true, noSpace: true },
  steps: { hasGrid: true },
}

export function BlockPlaceholder({ block }: { block: Block }) {
  const isDark = "isDark" in block && block.isDark

  return (
    <Wrapper {...wrappers[block._type]} {...(isDark && { theme: "dark-base" })}>
      <Container>
        <p className={styles.label}>{block._type}</p>
      </Container>
    </Wrapper>
  )
}
