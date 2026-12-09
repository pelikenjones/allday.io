import type { CSSProperties } from "react"
import { Button } from "@/components/elements/Button"
import { ButtonBlock } from "@/components/elements/ButtonBlock"
import { Container } from "@/components/elements/Container"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { SanityImage } from "@/components/elements/SanityImage"
import { Wrapper } from "@/components/elements/Wrapper"
import { cn } from "@/lib/cn"
import type { BlockProps } from "../types"
import styles from "./LogoGrid.module.css"

export function LogoGrid({
  headingBlock,
  isDark,
  logos,
  button,
  rows,
  convertToBW,
}: BlockProps<"logoGrid">) {
  const hasHeading = headingBlock?.heading || headingBlock?.subHeading
  // Only a whole number of columns is valid; otherwise the two-column layout stays
  const columns = logos && rows ? logos.length / rows : NaN

  return (
    <Wrapper
      noSpaceBottom
      hasGrid
      theme={isDark ? "dark-base" : "base"}
      className={styles.logoGrid}
    >
      <Container>
        {hasHeading && <HeadingBlock {...headingBlock} />}
        {logos && (
          <ul
            className={cn(
              styles.logos,
              convertToBW &&
                (isDark ? styles.blackAndWhiteOnDark : styles.blackAndWhite)
            )}
            style={
              Number.isInteger(columns)
                ? ({ "--columns": columns } as CSSProperties)
                : undefined
            }
          >
            {logos.map(
              (logo) =>
                logo.image && (
                  <li key={logo._key}>
                    <a
                      href={logo.url ?? undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SanityImage
                        image={logo.image}
                        className={
                          logo.image.isSvg ? styles.svg : styles.raster
                        }
                        unoptimized={logo.image.isSvg}
                        sizes="(min-width: 62em) 20vw, 60vw"
                      />
                    </a>
                  </li>
                )
            )}
          </ul>
        )}
        {button && (
          <ButtonBlock className={styles.buttonBlock}>
            <Button {...button} />
          </ButtonBlock>
        )}
      </Container>
    </Wrapper>
  )
}
