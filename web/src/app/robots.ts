import type { MetadataRoute } from "next"
import { isProduction, siteUrl } from "@/lib/site"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: isProduction
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
