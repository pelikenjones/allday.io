"use client"

import { useRouter } from "next/navigation"
import { VisualEditing } from "next-sanity/visual-editing"
import { DisableDraftMode } from "./DisableDraftMode"

// Click-to-edit overlays for the Presentation tool. Out of the box they only
// re-render the page when asked to by hand, so every edit in the Studio
// refreshes it here.
export function DraftMode() {
  const router = useRouter()

  return (
    <>
      <VisualEditing trailingSlash refresh={async () => router.refresh()} />
      <DisableDraftMode />
    </>
  )
}
