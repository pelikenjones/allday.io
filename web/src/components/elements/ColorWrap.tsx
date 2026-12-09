import type { CSSProperties, ReactNode } from "react"
import { brandTheme } from "@/lib/color"
import styles from "./ColorWrap.module.css"

// Themes everything inside it from a case study's brand colour.
export function ColorWrap({
  color,
  children,
}: {
  color: string | null
  children: ReactNode
}) {
  if (!color) return children

  return (
    <div
      data-brand
      className={styles.colorWrap}
      style={brandTheme(color) as CSSProperties}
    >
      {children}
    </div>
  )
}
