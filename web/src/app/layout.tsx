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
  style: ["normal", "italic"],
  variable: "--font-poppins",
  // Characters Poppins lacks, like →, fell back to plain sans-serif on the
  // old site, not to a resized Arial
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
    <html lang={settings?.globalSeo?.lang ?? "en"} className={poppins.variable}>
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
