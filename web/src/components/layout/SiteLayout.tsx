import type { ReactNode } from "react"
import { GridLines } from "@/components/elements/GridLines"
import { sanityFetch } from "@/sanity/live"
import { settingsQuery } from "@/sanity/queries"
import { Footer } from "./Footer"
import { NavBar } from "./NavBar"
import styles from "./SiteLayout.module.css"

export async function SiteLayout({ children }: { children: ReactNode }) {
  const { data: settings } = await sanityFetch({
    query: settingsQuery,
    stega: false,
  })

  return (
    <div className={styles.layout}>
      <div className={styles.body}>
        <GridLines />
        <NavBar
          links={settings?.navLinks ?? []}
          social={settings?.socialMediaHandle ?? null}
        />
        <main>{children}</main>
      </div>
      <Footer />
    </div>
  )
}
