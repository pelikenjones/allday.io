import { Button } from "@/components/elements/Button"
import { Container } from "@/components/elements/Container"
import { H1, SubHeading } from "@/components/elements/Heading"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./Banner2.module.css"

export function Banner2({
  headingBlock,
  description,
  button,
}: BlockProps<"banner2">) {
  return (
    <Wrapper theme="dark-watermelly" hasGrid className={styles.wrapper}>
      <Container className={styles.container}>
        <SubHeading>{headingBlock?.subHeading}</SubHeading>
        <H1 as="h2">{headingBlock?.heading}</H1>
        <p>{description}</p>
        <Button {...button} className={styles.button} />
      </Container>
    </Wrapper>
  )
}
