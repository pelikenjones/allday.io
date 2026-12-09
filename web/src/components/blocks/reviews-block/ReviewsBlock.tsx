import { Button } from "@/components/elements/Button"
import { ButtonBlock } from "@/components/elements/ButtonBlock"
import { Container } from "@/components/elements/Container"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./ReviewsBlock.module.css"

export function ReviewsBlock({ reviews, button }: BlockProps<"reviewsBlock">) {
  return (
    <Wrapper hasGrid>
      <Container className={styles.container}>
        {reviews?.map((review) => (
          <blockquote key={review._key} className={styles.review}>
            <p>{review.quote}</p>
            <footer>
              —{review.reviewer}, <cite>{review.company}</cite>
            </footer>
          </blockquote>
        ))}
        {button?.text && button.text !== " " && (
          <ButtonBlock>
            <Button {...button} />
          </ButtonBlock>
        )}
      </Container>
    </Wrapper>
  )
}
