import { Container } from "@/components/elements/Container"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { RichText } from "@/components/elements/RichText"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./TwoPanelText.module.css"

export function TwoPanelText({
  isDark,
  headingBlock,
  leftText,
  rightText,
}: BlockProps<"twoPanelText">) {
  return (
    <Wrapper hasGrid theme={isDark ? "dark-base" : "base"}>
      <Container className={styles.container}>
        {headingBlock && <HeadingBlock {...headingBlock} />}
        <div className={styles.sides}>
          {leftText && <RichText value={leftText} />}
          {rightText && <RichText value={rightText} />}
        </div>
      </Container>
    </Wrapper>
  )
}
