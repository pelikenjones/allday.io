import type { ComponentProps, ElementType } from "react"
import { cn } from "@/lib/cn"
import styles from "./Container.module.css"

type ContainerProps = ComponentProps<"div"> & {
  as?: ElementType
}

export function Container({
  as: Tag = "div",
  className,
  ...props
}: ContainerProps) {
  return <Tag className={cn(styles.container, className)} {...props} />
}
