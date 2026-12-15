// Global styles first, so component modules come after them in the cascade
import "@/styles/normalize.css"
import "@/styles/tokens.css"
import "@/styles/global.css"
import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import { draftMode } from "next/headers"
import { VisualEditing } from "next-sanity/visual-editing"
import { DisableDraftMode } from "@/components/layout/DisableDraftModeLazy"
import { SiteLayout } from "@/components/layout/SiteLayout"
import { siteUrl } from "@/lib/site"
import { SanityLive, sanityFetch } from "@/sanity/live"
import { globalSeoQuery } from "@/sanity/queries"
import { buildMetadata } from "@/sanity/seo"

// No 300: the old site's font URL never loaded Poppins Light, so its light
// text has always rendered at 400. Kept that way to match.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  // Characters Poppins lacks, like →, fell back to plain sans-serif on the
  // old site, not to a resized Arial
  adjustFontFallback: false,
})

// Italic is only ever the reviews block: the quote mark at 700 and the cite
// line at 300, which has no face of its own and lands on 400. Split out so it
// can skip the preload -- the four italic faces were ~34KB of high priority
// fetched ahead of the hero image on every page, for glyphs most pages never
// draw. Nothing styles text at 500 or 600 italic, so those two faces are gone.
// Both calls name the same family, so `font-style: italic` keeps resolving to
// the real face and no CSS has to point at this variable; it is here so the
// @font-face rules are bundled, and the browser fetches them on first use.
const poppinsItalic = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["italic"],
  variable: "--font-poppins-italic",
  preload: false,
  adjustFontFallback: false,
})

// From the old web manifest
export const viewport: Viewport = {
  themeColor: "#02161E",
}

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await sanityFetch({
    query: globalSeoQuery,
    stega: false,
  })
  return { metadataBase: new URL(siteUrl), ...buildMetadata({ settings }) }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: settings } = await sanityFetch({
    query: globalSeoQuery,
    stega: false,
  })
  const { isEnabled: isDraftMode } = await draftMode()

  return (
    <html
      lang={settings?.globalSeo?.lang ?? "en"}
      className={`${poppins.variable} ${poppinsItalic.variable}`}
    >
      <body>
        <SiteLayout>{children}</SiteLayout>
        <SanityLive />
        {isDraftMode && (
          <>
            <VisualEditing trailingSlash />
            <DisableDraftMode />
          </>
        )}
      </body>
    </html>
  )
}
