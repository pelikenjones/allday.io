import type { ReactNode } from "react"
import { VideoPopup } from "@/components/elements/VideoPopup"
import { cn } from "@/lib/cn"
import styles from "./VideoHolder.module.css"

// Puts a play button over its children that opens the video.
export function VideoHolder({
  url,
  className,
  children,
}: {
  url: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn(styles.holder, className)}>
      {children}
      <VideoPopup url={url} />
    </div>
  )
}
