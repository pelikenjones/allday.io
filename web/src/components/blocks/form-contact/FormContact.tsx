import { Container } from "@/components/elements/Container"
import { H4 } from "@/components/elements/Heading"
import { RichText } from "@/components/elements/RichText"
import { Wrapper } from "@/components/elements/Wrapper"
import { cn } from "@/lib/cn"
import { sanityFetch } from "@/sanity/live"
import { settingsQuery } from "@/sanity/queries"
import type { BlockProps } from "../types"
import { ContactForm } from "./ContactForm"
import { SocialLinks } from "./SocialLinks"
import styles from "./FormContact.module.css"

export async function FormContact({
  text,
  sidebarText,
}: BlockProps<"formContact">) {
  const { data: settings } = await sanityFetch({
    query: settingsQuery,
    stega: false,
  })

  return (
    <Wrapper hasGrid noSpace>
      <Container>
        <section className={cn(styles.layout, sidebarText && styles.twoColumn)}>
          {text && <div className={styles.text}>{text}</div>}
          <ContactForm />
          {sidebarText && (
            <div className={styles.sidebar}>
              <RichText value={sidebarText} />
              <div className={styles.social}>
                <H4>Find Us Here:</H4>
                <SocialLinks handles={settings?.socialMediaHandle ?? null} />
              </div>
            </div>
          )}
        </section>
      </Container>
    </Wrapper>
  )
}
