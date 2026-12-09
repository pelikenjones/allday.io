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

// Columns at the widest breakpoint: the largest of 5, 3 or 2 that divides the
// number of cards, else a single column.
function columnsFor(count: number) {
  if (count % 5 === 0) return styles.fiveUp
  if (count % 3 === 0) return styles.threeUp
  if (count % 2 === 0) return styles.twoUp
  return styles.oneUp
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
            count % 2 === 1 && styles.odd,
            columnsFor(count)
          )}
        >
          {caseStudies?.map((caseStudy, index) => {
            const { image } = caseStudy
            const hasImage = Boolean(image?.asset)
            const spansRow = count % 2 === 1 && index === 0

            return (
              <li
                key={caseStudy._id}
                className={styles.card}
                style={cardColors(caseStudy.color)}
              >
                {image && hasImage && (
                  <div className={styles.image}>
                    <SanityImage
                      image={image}
                      alt={image.alt || caseStudy.title || ""}
                      fill
                      sizes={
                        spansRow
                          ? "(min-width: 75em) 50vw, 100vw"
                          : "(min-width: 48em) 50vw, 100vw"
                      }
                      loading={isFirst && index === 0 ? "eager" : "lazy"}
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                )}
                <Link
                  href={caseStudy.href ?? "/"}
                  className={cn(styles.link, hasImage && styles.withImage)}
                >
                  <span className={styles.name}>{caseStudy.title}</span>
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
