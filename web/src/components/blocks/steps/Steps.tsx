import { Container } from "@/components/elements/Container"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { RichText } from "@/components/elements/RichText"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./Steps.module.css"

export function Steps({
  isActive,
  isDark,
  headingBlock,
  steps,
}: BlockProps<"steps">) {
  if (isActive === false) return null

  return (
    <Wrapper hasGrid theme={isDark ? "dark-base" : "base"}>
      <Container>
        {(headingBlock?.heading || headingBlock?.subHeading) && (
          <HeadingBlock {...headingBlock} />
        )}
        {steps && (
          <ol className={styles.steps}>
            {steps.map((step) => (
              <li key={step._key} className={styles.step}>
                <div>{step.text && <RichText value={step.text} />}</div>
              </li>
            ))}
          </ol>
        )}
      </Container>
    </Wrapper>
  )
}
