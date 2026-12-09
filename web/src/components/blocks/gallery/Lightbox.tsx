import { type Ref, useEffect, useState } from "react"
import {
  SanityImage,
  type SanityImageData,
} from "@/components/elements/SanityImage"
import styles from "./Lightbox.module.css"

type LightboxProps = {
  ref: Ref<HTMLDialogElement>
  images: (SanityImageData & { _key: string })[]
  // The image on show, or null while the dialog is closed
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}

export function Lightbox({
  ref,
  images,
  index,
  onIndexChange,
  onClose,
}: LightboxProps) {
  const [isFullscreen, setFullscreen] = useState(false)
  const current = index === null ? null : images[index]
  const last = images.length - 1

  useEffect(() => {
    const update = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener("fullscreenchange", update)
    return () => document.removeEventListener("fullscreenchange", update)
  }, [])

  function step(direction: 1 | -1) {
    if (index === null) return
    const next = index + direction
    if (next >= 0 && next <= last) onIndexChange(next)
  }

  function toggleFullscreen(dialog: HTMLElement | null) {
    if (document.fullscreenElement) document.exitFullscreen()
    else dialog?.requestFullscreen()
  }

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label="Image gallery"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1)
        if (event.key === "ArrowRight") step(1)
        if (event.key === "f") toggleFullscreen(event.currentTarget)
      }}
    >
      {current && index !== null && (
        <>
          <div className={styles.header}>
            <span>
              <button
                type="button"
                className={styles.headerButton}
                aria-label={
                  isFullscreen ? "Exit fullscreen (f)" : "Enter fullscreen (f)"
                }
                onClick={(event) =>
                  toggleFullscreen(event.currentTarget.closest("dialog"))
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14.016 5.016h4.969v4.969h-1.969v-3h-3v-1.969zM17.016 17.016v-3h1.969v4.969h-4.969v-1.969h3zM5.016 9.984v-4.969h4.969v1.969h-3v3h-1.969zM6.984 14.016v3h3v1.969h-4.969v-4.969h1.969z" />
                </svg>
              </button>
              <button
                type="button"
                className={styles.headerButton}
                aria-label="Close (esc)"
                onClick={(event) =>
                  event.currentTarget.closest("dialog")?.close()
                }
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.984 6.422l-5.578 5.578 5.578 5.578-1.406 1.406-5.578-5.578-5.578 5.578-1.406-1.406 5.578-5.578-5.578-5.578 1.406-1.406 5.578 5.578 5.578-5.578z" />
                </svg>
              </button>
            </span>
          </div>
          <SanityImage
            key={current._key}
            image={current}
            alt={current.alt ?? ""}
            sizes="100vw"
            className={styles.picture}
          />
          {index > 0 && (
            <button
              type="button"
              className={`${styles.nav} ${styles.previous}`}
              aria-label="Previous (left arrow)"
              onClick={() => step(-1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15.422 16.078l-1.406 1.406-6-6 6-6 1.406 1.406-4.594 4.594z" />
              </svg>
            </button>
          )}
          {index < last && (
            <button
              type="button"
              className={`${styles.nav} ${styles.next}`}
              aria-label="Next (right arrow)"
              onClick={() => step(1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9.984 6l6 6-6 6-1.406-1.406 4.594-4.594-4.594-4.594z" />
              </svg>
            </button>
          )}
          <div className={styles.footer}>
            <span aria-live="polite">{`${index + 1} of ${images.length}`}</span>
          </div>
        </>
      )}
    </dialog>
  )
}
