import Link from "next/link"
import { Container } from "@/components/elements/Container"
import { H3, SubHeading } from "@/components/elements/Heading"
import { HeadingBlock } from "@/components/elements/HeadingBlock"
import { Wrapper } from "@/components/elements/Wrapper"
import { formatLongDate } from "@/lib/date"
import { contactPath, privacyPath } from "@/lib/links"
import { Logo } from "./Logo"
import styles from "./Footer.module.css"

const builtAt = new Date(process.env.BUILD_TIME ?? Date.now())

export function Footer() {
  return (
    <div role="contentinfo">
      <Wrapper hasGrid className={styles.wrapper}>
        <Container as="footer" className={styles.footer}>
          <div>
            <p>
              © 2015–{builtAt.getUTCFullYear()} AllDayIO. All rights reserved.{" "}
              <Link href={privacyPath} className={styles.privacy}>
                Privacy Policy
              </Link>
            </p>
            <p>
              This site was built on {formatLongDate(builtAt)} with{" "}
              <a href="https://nextjs.org">Next.js</a>, hosted by{" "}
              <a href="https://netlify.com">Netlify</a>, and populated by{" "}
              <a href="https://sanity.io">Sanity</a>.
            </p>
          </div>
          <Link href="/" aria-label="AllDay home">
            <Logo className={styles.logo} />
          </Link>
        </Container>
      </Wrapper>
      <Wrapper
        hasGrid
        theme="dark-pulp"
        noSpace
        zIndex={1}
        className={styles.wrapper}
      >
        <div className={styles.cta}>
          <div>
            <HeadingBlock className={styles.ctaHeading}>
              <SubHeading>Ready to get the ball rolling?</SubHeading>
              <Link href={contactPath}>
                <H3>Let us know what you need!</H3>
              </Link>
            </HeadingBlock>
          </div>
        </div>
      </Wrapper>
    </div>
  )
}
