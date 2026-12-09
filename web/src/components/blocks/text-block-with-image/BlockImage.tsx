import {
  SanityImage,
  type SanityImageData,
} from "@/components/elements/SanityImage"
import { cn } from "@/lib/cn"
import styles from "./BlockImage.module.css"

// Height as a percentage of width, with the editor's crop applied.
function aspect({ asset, crop }: SanityImageData) {
  const { width, height } = asset?.metadata?.dimensions ?? {}
  if (!width || !height) return 56.25
  const spanX = 1 - (crop?.left ?? 0) - (crop?.right ?? 0)
  const spanY = 1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)
  return ((height * spanY) / (width * spanX)) * 100
}

type BlockImageProps = {
  image: SanityImageData
  // Overrides the image's own proportions
  ratio?: number
  sizes: string
  className?: string
}

// Fills a box that is as tall as the image by default, or whatever height the
// parent gives it. The image covers the box.
export function BlockImage({
  image,
  ratio,
  sizes,
  className,
}: BlockImageProps) {
  return (
    <div className={cn(styles.box, className)}>
      <div style={{ paddingBottom: `${ratio ?? aspect(image)}%` }} />
      <SanityImage image={image} fill sizes={sizes} className={styles.image} />
    </div>
  )
}
