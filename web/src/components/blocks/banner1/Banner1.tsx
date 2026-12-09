import Image from "next/image"
import { Button } from "@/components/elements/Button"
import { Container } from "@/components/elements/Container"
import { H1, SubHeading } from "@/components/elements/Heading"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./Banner1.module.css"

export function Banner1({
  headingBlock,
  description,
  button,
}: BlockProps<"banner1">) {
  return (
    <Wrapper theme="dark-watermelly" hasGrid className={styles.wrapper}>
      <Container className={styles.container}>
        <SubHeading>{headingBlock?.subHeading}</SubHeading>
        <H1 as="h2">{headingBlock?.heading}</H1>
        <p>{description}</p>
        <Button {...button} className={styles.button} />
      </Container>
      <div className={styles.pineappleDude}>
        <Image
          src="/pineappledude.png"
          alt=""
          width={323}
          height={616}
          className={styles.image}
        />
      </div>
    </Wrapper>
  )
}
