import type { ReactNode } from "react"
import { cn } from "@/lib/cn"
import styles from "./ButtonBlock.module.css"

// Spaces a button off the content above it.
export function ButtonBlock({
  left,
  className,
  children,
}: {
  left?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn(styles.buttonBlock, left && styles.left, className)}>
      {children}
    </div>
  )
}
