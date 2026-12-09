import type { MetadataRoute } from "next"
import { siteUrl } from "@/lib/site"
import { sanityFetch } from "@/sanity/live"
import { sitemapQuery } from "@/sanity/queries"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data: pages } = await sanityFetch({
    query: sitemapQuery,
    perspective: "published",
    stega: false,
  })

  return pages.map(({ href, _updatedAt }) => ({
    url: new URL(href ?? "/", siteUrl).href,
    lastModified: _updatedAt,
    changeFrequency: "monthly",
    priority: href === "/" ? 1 : 0.5,
  }))
}
