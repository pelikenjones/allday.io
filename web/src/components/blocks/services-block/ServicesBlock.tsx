import { Button } from "@/components/elements/Button"
import { ButtonBlock } from "@/components/elements/ButtonBlock"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import { ServiceBox } from "./ServiceBox"
import styles from "./ServicesBlock.module.css"

export function ServicesBlock({
  headingBlock,
  services,
  button,
}: BlockProps<"servicesBlock">) {
  const hasHeading = headingBlock?.heading || headingBlock?.subHeading

  return (
    <Wrapper hasGrid>
      {hasHeading && <HeadingBlock {...headingBlock} />}
      <ul className={styles.services}>
        {services?.map((service, index) => (
          <ServiceBox key={service._id} service={service} number={index + 1} />
        ))}
      </ul>
      {button?.text && button.text !== " " && (
        <ButtonBlock>
          <Button {...button} />
        </ButtonBlock>
      )}
    </Wrapper>
  )
}
