import { Button } from "@/components/elements/Button"
import { RichText } from "@/components/elements/RichText"
import { SanityImage } from "@/components/elements/SanityImage"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import styles from "./HeroHome.module.css"
import { RotatingText } from "./RotatingText"

export function HeroHome({
  bigText,
  rotatingText,
  timeOnSlide,
  text,
  imageLeft,
  button,
}: BlockProps<"heroHome">) {
  return (
    <Wrapper hasGrid noSpace>
      <section className={styles.split}>
        {imageLeft && (
          <div className={styles.image}>
            <SanityImage
              image={imageLeft}
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        )}
        <div className={styles.text}>
          <div className={styles.inner}>
            <div className={styles.big}>{bigText}</div>
            <div className={styles.medium}>
              <RotatingText
                phrases={rotatingText ?? []}
                pause={timeOnSlide ?? 0}
              />
            </div>
            <div className={styles.small}>
              {text && <RichText value={text} />}
            </div>
            <div className={styles.small}>-AllDay</div>
          </div>
          <Button {...button} />
        </div>
      </section>
    </Wrapper>
  )
}
