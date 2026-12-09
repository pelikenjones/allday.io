import { cn } from "@/lib/cn"
import styles from "./PlayButton.module.css"

// Pulsing play icon for video covers. Decorative: the cover it sits on is the control.
export function PlayButton({
  center,
  className,
}: {
  center?: boolean
  className?: string
}) {
  return (
    <div
      className={cn(styles.playButton, center && styles.center, className)}
      aria-hidden="true"
    >
      <div className={styles.circle} />
      <div className={cn(styles.circle, styles.delayed)} />
      <div className={styles.icon}>
        <svg height="100%" width="100%">
          <polygon className={styles.triangle} points="5,0 30,15 5,30" />
          <path
            className={styles.path}
            d="M5,0 L30,15 L5,30z"
            fill="none"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  )
}
