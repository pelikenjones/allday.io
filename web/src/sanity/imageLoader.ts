"use client"

import type { ImageLoaderProps } from "next/image"

// next/image asks for each width it needs; the Sanity CDN resizes on the fly.
// Anything that isn't a Sanity image is served as is.
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (!src.startsWith("https://cdn.sanity.io/")) return src

  const url = new URL(src)
  url.searchParams.set("w", String(width))
  url.searchParams.set("q", String(quality ?? 75))
  url.searchParams.set("fit", "max")
  url.searchParams.set("auto", "format")
  return url.href
}
