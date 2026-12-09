import type { ReactNode } from "react"
import { cn } from "@/lib/cn"
import { H1, SubHeading, accentPunctuation } from "./Heading"
import styles from "./HeadingBlock.module.css"

type HeadingBlockProps = {
  heading?: string | null
  subHeading?: string | null
  left?: boolean
  className?: string
  children?: ReactNode
}

// A subheading and heading pair, or whatever children are passed in their place.
export function HeadingBlock({
  heading,
  subHeading,
  left,
  className,
  children,
}: HeadingBlockProps) {
  return (
    <div className={cn(styles.headingBlock, left && styles.left, className)}>
      {heading || subHeading ? (
        <>
          {subHeading && (
            <SubHeading className={styles.subHeading}>{subHeading}</SubHeading>
          )}
          {heading && <H1 as="h2">{accentPunctuation(heading)}</H1>}
        </>
      ) : (
        children
      )}
    </div>
  )
}
