import type { ComponentProps } from "react"
import { cn } from "@/lib/cn"
import { GridLines } from "./GridLines"
import styles from "./Wrapper.module.css"

export type Theme =
  | "base"
  | "dark-base"
  | "light-pulp"
  | "dark-pulp"
  | "light-watermelly"
  | "dark-watermelly"

type WrapperProps = ComponentProps<"section"> & {
  theme?: Theme
  hasGrid?: boolean
  noSpace?: boolean
  noSpaceTop?: boolean
  noSpaceBottom?: boolean
  extraSpace?: boolean
  halfSpace?: boolean
  zIndex?: number
}

// A full-width page section. Sets its theme for everything inside it.
export function Wrapper({
  theme = "base",
  hasGrid,
  noSpace,
  noSpaceTop,
  noSpaceBottom,
  extraSpace,
  halfSpace,
  zIndex,
  className,
  style,
  children,
  ...props
}: WrapperProps) {
  return (
    <section
      data-theme={theme}
      className={cn(
        styles.wrapper,
        extraSpace && styles.extraSpace,
        halfSpace && styles.halfSpace,
        hasGrid && styles.hasGrid,
        noSpace && styles.noSpace,
        noSpaceBottom && styles.noSpaceBottom,
        noSpaceTop && styles.noSpaceTop,
        className
      )}
      style={zIndex === undefined ? style : { zIndex, ...style }}
      {...props}
    >
      {hasGrid && <GridLines />}
      {children}
    </section>
  )
}
