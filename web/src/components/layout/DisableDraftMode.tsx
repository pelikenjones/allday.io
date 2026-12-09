"use client"

import { useIsPresentationTool } from "next-sanity/hooks"
import styles from "./DisableDraftMode.module.css"

// Inside the Presentation tool the Studio controls draft mode, so the link
// only shows when the draft site is opened on its own.
export function DisableDraftMode() {
  if (useIsPresentationTool() !== false) return null

  return (
    // A plain anchor: Link would prefetch the route and switch draft mode off.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a className={styles.link} href="/api/draft-mode/disable">
      Exit draft mode
    </a>
  )
}
