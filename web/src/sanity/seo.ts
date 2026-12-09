import type { Metadata } from "next"
import type { GlobalSeoQueryResult, PageQueryResult } from "@/sanity.types"
import { urlFor } from "./image"

type PageSeo = NonNullable<NonNullable<PageQueryResult>["seo"]>
type GlobalSeo = NonNullable<GlobalSeoQueryResult>

type MetadataInput = {
  seo?: PageSeo | null
  settings: GlobalSeo | null
  // Path with a trailing slash, resolved against `metadataBase`
  path?: string
}

// Page values win; empty ones fall back to the site defaults, as the old Seo
// component did.
export function buildMetadata({
  seo,
  settings,
  path,
}: MetadataInput): Metadata {
  const defaults = settings?.globalSeo
  const title = seo?.title || defaults?.title || undefined
  const description = seo?.description || defaults?.description || undefined
  const shareImage = seo?.image?.asset ? seo.image : defaults?.image
  const images = shareImage?.asset
    ? [
        {
          url: urlFor(shareImage)
            .width(1200)
            .height(630)
            .fit("crop")
            .format("jpg")
            .url(),
          width: 1200,
          height: 630,
        },
      ]
    : undefined

  return {
    title,
    description,
    keywords: seo?.keywords?.length ? seo.keywords : undefined,
    alternates: path ? { canonical: path } : undefined,
    robots: { index: seo?.index !== false, follow: seo?.follow !== false },
    openGraph: { type: "website", title, description, url: path, images },
    twitter: {
      card: "summary",
      creator: settings?.twitter ?? undefined,
      title,
      description,
    },
  }
}
