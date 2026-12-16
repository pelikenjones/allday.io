import Link from "next/link"
import { Button } from "@/components/elements/Button"
import { ButtonBlock } from "@/components/elements/ButtonBlock"
import { Container } from "@/components/elements/Container"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { SanityImage } from "@/components/elements/SanityImage"
import { Wrapper } from "@/components/elements/Wrapper"
import { cn } from "@/lib/cn"
import type { CaseStudiesBlockProps } from "./CaseStudiesBlock"
import { cardColors } from "./cardColors"
import styles from "./CaseStudyBlocks.module.css"

// Three columns on a large desktop; a multiple of five gets two wide cards
// over rows of three so no card is left alone.
function columnsFor(count: number) {
  return count % 5 === 0 ? styles.fiveUp : styles.threeUp
}

export function CaseStudyBlocks({
  headingBlock,
  caseStudies,
  isDark,
  button,
  layout,
  isFirst,
}: CaseStudiesBlockProps) {
  const hasHeading = headingBlock?.heading || headingBlock?.subHeading
  const isFullBlock = layout === "fullBlock"
  const count = caseStudies?.length ?? 0
  const Inner = isFullBlock ? "div" : Container

  return (
    <Wrapper hasGrid theme={isDark ? "dark-base" : "base"}>
      {hasHeading && <HeadingBlock {...headingBlock} />}
      <Inner>
        <ul
          className={cn(
            styles.list,
            isFullBlock && styles.fullBlock,
            columnsFor(count)
          )}
        >
          {caseStudies?.map((caseStudy, index) => {
            const { image } = caseStudy
            const hasImage = Boolean(image?.asset)

            return (
              <li
                key={caseStudy._id}
                className={cn(styles.card, hasImage && styles.withImage)}
                style={cardColors(caseStudy.color)}
              >
                <Link href={caseStudy.href ?? "/"} className={styles.link}>
                  <span className={styles.name}>{caseStudy.title}</span>
                  {image && hasImage && (
                    <span className={styles.image}>
                      <SanityImage
                        image={image}
                        alt={image.alt || caseStudy.title || ""}
                        sizes="(min-width: 48em) 50vw, 100vw"
                        loading={isFirst && index === 0 ? "eager" : "lazy"}
                        className={styles.picture}
                      />
                    </span>
                  )}
                  <span className={styles.projectType}>
                    {caseStudy.projectType}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        {button && (
          <ButtonBlock>
            <Button {...button} />
          </ButtonBlock>
        )}
      </Inner>
    </Wrapper>
  )
}
