import { Container } from "@/components/elements/Container"
import { H3 } from "@/components/elements/Heading"
import { RichText } from "@/components/elements/RichText"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./TextBlockQuarters.module.css"

export function TextBlockQuarters({
  heading,
  isDark,
  text,
}: BlockProps<"textBlockQuarters">) {
  return (
    <Wrapper hasGrid theme={isDark ? "dark-base" : "base"}>
      <Container className={styles.container}>
        <H3 as="h2">{heading || ""}</H3>
        {text && (
          <div className={styles.text}>
            <RichText value={text} />
          </div>
        )}
      </Container>
    </Wrapper>
  )
}
