import { type RefObject, useEffect, useState } from "react"

export type HeadroomState = "unfixed" | "pinned" | "unpinned"

// The thresholds react-headroom ran with on the old site
const upTolerance = 5
const downTolerance = 25

// Hides the header while scrolling down and brings it back on the way up.
export function useHeadroom(ref: RefObject<HTMLElement | null>) {
  const [state, setState] = useState<HeadroomState>("unfixed")
  const [animated, setAnimated] = useState(false)
  const [height, setHeight] = useState<number>()

  useEffect(() => {
    const element = ref.current
    if (!element) return

    let current: HeadroomState = "unfixed"
    let lastY = window.scrollY
    let headerHeight = element.offsetHeight
    let ticking = false
    setHeight(headerHeight)

    function move(next: HeadroomState, animate: boolean) {
      current = next
      setState(next)
      setAnimated(animate)
    }

    function update() {
      ticking = false
      const y = window.scrollY
      const down = y >= lastY
      const distance = Math.abs(y - lastY)
      // Ignore overscroll bounce at either end of the page
      const outOfBounds =
        y < 0 ||
        y + window.innerHeight > document.documentElement.scrollHeight

      if (outOfBounds) {
        // nothing
      } else if (y <= 0) {
        if (current !== "unfixed") move("unfixed", false)
      } else if (current === "unfixed") {
        if (down && y > headerHeight) move("unpinned", false)
      } else if (current === "pinned") {
        if (down && y > headerHeight && distance > downTolerance) {
          move("unpinned", true)
        }
      } else if (!down && (distance > upTolerance || y <= headerHeight)) {
        move("pinned", true)
      }
      lastY = y
    }

    function onScroll() {
      if (ticking) return
      ticking = true
      requestAnimationFrame(update)
    }

    function onResize() {
      headerHeight = element!.offsetHeight
      setHeight(headerHeight)
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
    }
  }, [ref])

  return { state, animated, height }
}
