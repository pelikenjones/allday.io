// Global styles first, so component modules come after them in the cascade
import "@/styles/normalize.css"
import "@/styles/tokens.css"
import "@/styles/global.css"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { SiteLayout } from "@/components/layout/SiteLayout"
import { SanityLive } from "@/sanity/live"

// No 300: the old site's font URL never loaded Poppins Light, so its light
// text has always rendered at 400. Kept that way to match.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "AllDay",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <SiteLayout>{children}</SiteLayout>
        <SanityLive />
      </body>
    </html>
  )
}
