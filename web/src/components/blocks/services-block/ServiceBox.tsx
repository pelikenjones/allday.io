import Link from "next/link"
import { SanityImage } from "@/components/elements/SanityImage"
import { cn } from "@/lib/cn"
import type { BlockProps } from "../types"
import styles from "./ServiceBox.module.css"

type Service = NonNullable<BlockProps<"servicesBlock">["services"]>[number]

export function ServiceBox({
  service,
  number,
}: {
  service: Service
  number: number
}) {
  const { title, href, image } = service
  const hasImage = Boolean(image?.asset)

  return (
    <li className={styles.box}>
      {image && hasImage && (
        <div className={styles.image}>
          <SanityImage
            image={image}
            alt={title ?? ""}
            fill
            sizes="(min-width: 75em) 25vw, (min-width: 48em) 50vw, 100vw"
            style={{ objectFit: "cover" }}
          />
        </div>
      )}
      <Link href={href ?? "/"} className={styles.link}>
        <span className={cn(styles.number, hasImage && styles.onImage)}>
          {number}
        </span>
        <span className={cn(styles.name, hasImage && styles.onImage)}>
          {title}
        </span>
      </Link>
    </li>
  )
}
