import type { ComponentProps, ElementType } from "react"
import { cn } from "@/lib/cn"
import styles from "./Heading.module.css"

type HeadingProps = ComponentProps<"h1"> & {
  as?: ElementType
}

// Each size renders its own tag by default; `as` changes the tag, not the size.
function heading(level: 1 | 2 | 3 | 4 | 5 | 6) {
  return function Heading({ as, className, ...props }: HeadingProps) {
    const Tag = as ?? `h${level}`
    return (
      <Tag
        className={cn(styles.heading, styles[`h${level}`], className)}
        {...props}
      />
    )
  }
}

export const H1 = heading(1)
export const H2 = heading(2)
export const H3 = heading(3)
export const H4 = heading(4)
export const H5 = heading(5)
export const H6 = heading(6)

const punctuation = /([.,/#!$%^&*;:{}=\-_`~()])/

// Picks out punctuation in the accent colour, e.g. the full stop in "Trust."
export function accentPunctuation(text: string) {
  return text.split(punctuation).map((part, index) =>
    index % 2 ? (
      <span key={index} className={styles.accent}>
        {part}
      </span>
    ) : (
      part
    )
  )
}

export function SubHeading({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn(styles.subHeading, className)} {...props} />
}
