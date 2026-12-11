import type { CSSProperties } from "react"
import { Button } from "@/components/elements/Button"
import { Container } from "@/components/elements/Container"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./ButtonsBlock.module.css"

export function ButtonsBlock({
  headingBlock,
  buttons,
  isDark,
}: BlockProps<"buttonsBlock">) {
  return (
    <Wrapper hasGrid theme={isDark ? "dark-base" : "base"}>
      <Container>
        {(headingBlock?.heading || headingBlock?.subHeading) && (
          <HeadingBlock {...headingBlock} />
        )}
        {buttons && (
          <div
            className={styles.buttons}
            style={{ "--count": Math.min(buttons.length, 3) } as CSSProperties}
          >
            {buttons.map((button) => (
              <Button key={button._key} {...button} />
            ))}
          </div>
        )}
      </Container>
    </Wrapper>
  )
}
