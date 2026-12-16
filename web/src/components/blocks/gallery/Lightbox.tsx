import {
  type MouseEvent,
  type Ref,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import {
  imageGeometry,
  SanityImage,
  type SanityImageData,
} from "@/components/elements/SanityImage"
import { cn } from "@/lib/cn"
import styles from "./Lightbox.module.css"

type LightboxProps = {
  ref: Ref<HTMLDialogElement>
  images: (SanityImageData & { _key: string })[]
  // The image on show, or null while the dialog is closed
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
  label?: string
}

// Where the image's pixels land inside an element that shows it with
// `object-fit: contain`: the letterboxed bars around it are left out.
function containedRect(box: DOMRect, width: number, height: number) {
  const scale = Math.min(box.width / width, box.height / height)
  const w = width * scale
  const h = height * scale
  return {
    left: box.left + (box.width - w) / 2,
    top: box.top + (box.height - h) / 2,
    width: w,
    height: h,
  }
}

export function Lightbox({
  ref,
  images,
  index,
  onIndexChange,
  onClose,
  label = "Image gallery",
}: LightboxProps) {
  const [isFullscreen, setFullscreen] = useState(false)
  // The index shown at its natural pixel size, if any. Keyed by index so
  // moving to another image lands back in fit mode.
  const [zoomedIndex, setZoomedIndex] = useState<number | null>(null)
  // Whether the image is bigger than the space it is fitted into, so that
  // zooming would show more detail
  const [canZoom, setCanZoom] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  // The point to keep under the cursor when the image zooms, as a fraction
  // of the image and the cursor's offset inside the stage
  const focus = useRef<{ fx: number; fy: number; x: number; y: number } | null>(
    null
  )

  const current = index === null ? null : images[index]
  const last = images.length - 1
  const zoomed = index !== null && zoomedIndex === index
  const natural = current ? imageGeometry(current) : null

  useEffect(() => {
    const update = () => setFullscreen(!!document.fullscreenElement)
    document.addEventListener("fullscreenchange", update)
    return () => document.removeEventListener("fullscreenchange", update)
  }, [])

  // Measure the stage so the zoom cursor only shows when zooming would
  // enlarge the image. Re-measured when the viewport or fullscreen changes.
  const naturalWidth = natural?.width ?? 0
  const naturalHeight = natural?.height ?? 0
  useEffect(() => {
    const element = stage.current
    if (!element) return
    // Observing fires once straight away, which covers the first measure
    const observer = new ResizeObserver(() => {
      setCanZoom(
        naturalWidth > element.clientWidth ||
          naturalHeight > element.clientHeight
      )
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [naturalWidth, naturalHeight])

  // Once the zoomed image has laid out, scroll so the clicked point stays
  // under the cursor
  useLayoutEffect(() => {
    const element = stage.current
    const point = focus.current
    if (!zoomed || !element || !point) return
    focus.current = null
    const offsetX = Math.max(0, (element.clientWidth - naturalWidth) / 2)
    const offsetY = Math.max(0, (element.clientHeight - naturalHeight) / 2)
    element.scrollLeft = point.fx * naturalWidth + offsetX - point.x
    element.scrollTop = point.fy * naturalHeight + offsetY - point.y
  }, [zoomed, naturalWidth, naturalHeight])

  function step(direction: 1 | -1) {
    if (index === null) return
    const next = index + direction
    if (next >= 0 && next <= last) {
      setZoomedIndex(null)
      onIndexChange(next)
    }
  }

  function toggleFullscreen(dialog: HTMLElement | null) {
    if (document.fullscreenElement) document.exitFullscreen()
    else dialog?.requestFullscreen()
  }

  // Clicking the empty space around the image closes the dialog
  function closeOnSelfClick(event: MouseEvent<HTMLElement>) {
    if (event.target === event.currentTarget) {
      event.currentTarget.closest("dialog")?.close()
    }
  }

  function onPictureClick(event: MouseEvent<HTMLImageElement>) {
    if (index === null || !natural) return
    const picture = event.currentTarget
    const stageElement = stage.current

    if (zoomed) {
      setZoomedIndex(null)
      return
    }

    // In fit mode the <img> box spans the stage, so a click on its
    // letterboxed bars counts as a click beside the image
    const rect = containedRect(
      picture.getBoundingClientRect(),
      natural.width,
      natural.height
    )
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.left + rect.width &&
      event.clientY >= rect.top &&
      event.clientY <= rect.top + rect.height
    if (!inside) {
      picture.closest("dialog")?.close()
      return
    }

    if (!canZoom) return
    if (stageElement) {
      const stageRect = stageElement.getBoundingClientRect()
      focus.current = {
        fx: (event.clientX - rect.left) / rect.width,
        fy: (event.clientY - rect.top) / rect.height,
        x: event.clientX - stageRect.left,
        y: event.clientY - stageRect.top,
      }
    }
    setZoomedIndex(index)
  }

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={label}
      onClose={() => {
        setZoomedIndex(null)
        onClose()
      }}
      onClick={closeOnSelfClick}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1)
        if (event.key === "ArrowRight") step(1)
        if (event.key === "f") toggleFullscreen(event.currentTarget)
      }}
    >
      {current && index !== null && natural && (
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
          <div
            ref={stage}
            className={cn(styles.stage, zoomed && styles.zoomed)}
            onClick={closeOnSelfClick}
          >
            <div className={styles.canvas} onClick={closeOnSelfClick}>
              <SanityImage
                key={current._key}
                image={current}
                alt={current.alt ?? ""}
                // Zoomed, the image is as wide as its pixels, so the browser
                // is told that width and picks a source at least that large
                sizes={zoomed ? `${natural.width}px` : "100vw"}
                className={cn(
                  styles.picture,
                  zoomed ? styles.zoomOut : canZoom && styles.zoomIn
                )}
                style={
                  zoomed
                    ? { width: natural.width, height: natural.height }
                    : undefined
                }
                onClick={onPictureClick}
              />
            </div>
          </div>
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
          {images.length > 1 && (
            <div className={styles.footer}>
              <span aria-live="polite">{`${index + 1} of ${images.length}`}</span>
            </div>
          )}
        </>
      )}
    </dialog>
  )
}
