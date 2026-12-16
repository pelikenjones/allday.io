import Image, { type ImageProps } from "next/image"
import type { SanityImageCrop, SanityImageHotspot } from "@/sanity.types"
import { urlFor } from "@/sanity/image"

// The shape `imageFields` in sanity/queries.ts projects.
export type SanityImageData = {
  asset: {
    _id: string
    metadata: {
      lqip: string | null
      isOpaque: boolean | null
      dimensions: { width: number | null; height: number | null } | null
    } | null
  } | null
  crop?: SanityImageCrop | null
  hotspot?: SanityImageHotspot | null
  alt?: string | null
}

type SanityImageProps = Omit<ImageProps, "src" | "alt" | "width" | "height"> & {
  image: SanityImageData
  alt?: string
}

// Size of the image once the editor's crop is applied, and where the hotspot
// lands inside it.
export function imageGeometry({ asset, crop, hotspot }: SanityImageData) {
  const width = asset?.metadata?.dimensions?.width ?? 0
  const height = asset?.metadata?.dimensions?.height ?? 0
  const { top = 0, bottom = 0, left = 0, right = 0 } = crop ?? {}
  const spanX = 1 - left - right
  const spanY = 1 - top - bottom

  return {
    width: Math.round(width * spanX),
    height: Math.round(height * spanY),
    position: hotspot
      ? `${(((hotspot.x ?? 0.5) - left) / spanX) * 100}% ${(((hotspot.y ?? 0.5) - top) / spanY) * 100}%`
      : undefined,
  }
}

export function SanityImage({
  image,
  alt,
  fill,
  style,
  ...props
}: SanityImageProps) {
  if (!image.asset) return null

  const { width, height, position } = imageGeometry(image)
  // A blurred preview shows through the clear parts of a transparent image
  // until it loads, so only opaque images get one. Eager images sit at the
  // top of the page and arrive too fast for it to be more than a flicker.
  const { lqip, isOpaque } = image.asset.metadata ?? {}
  const blur = lqip && isOpaque && props.loading !== "eager"

  return (
    <Image
      src={urlFor(image).url()}
      alt={alt ?? image.alt ?? ""}
      {...(fill ? { fill } : { width, height })}
      placeholder={blur ? (lqip as `data:image/${string}`) : "empty"}
      style={fill && position ? { objectPosition: position, ...style } : style}
      {...props}
    />
  )
}
