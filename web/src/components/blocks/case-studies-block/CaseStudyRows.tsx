import Link from "next/link"
import { Button } from "@/components/elements/Button"
import { Container } from "@/components/elements/Container"
import { H1, SubHeading } from "@/components/elements/Heading"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import { cardColors } from "./cardColors"
import styles from "./CaseStudyRows.module.css"

export function CaseStudyRows({
  headingBlock,
  caseStudies,
  isDark,
}: BlockProps<"caseStudiesBlock">) {
  const theme = isDark ? "dark-base" : "base"
  const hasHeading = headingBlock?.heading || headingBlock?.subHeading

  return (
    <>
      {hasHeading && (
        <Wrapper theme={theme} noSpaceBottom hasGrid>
          <HeadingBlock {...headingBlock} />
        </Wrapper>
      )}
      <Wrapper theme={theme} hasGrid noSpace className={styles.rows}>
        {caseStudies?.map((caseStudy) => (
          <Wrapper
            key={caseStudy._id}
            theme={theme}
            className={styles.row}
            style={cardColors(caseStudy.color)}
          >
            {caseStudy.href && (
              <Link
                href={caseStudy.href}
                className={styles.overlay}
                tabIndex={-1}
                aria-hidden="true"
              />
            )}
            <div className={styles.block}>
              <Container className={styles.container}>
                <H1 as="h2">{caseStudy.title}</H1>
                <SubHeading>{caseStudy.projectType}</SubHeading>
                <p>{caseStudy.excerpt}</p>
                {caseStudy.href && (
                  <Button
                    link={{ href: caseStudy.href }}
                    className={styles.button}
                  >
                    View Project Details
                  </Button>
                )}
              </Container>
            </div>
          </Wrapper>
        ))}
      </Wrapper>
    </>
  )
}
