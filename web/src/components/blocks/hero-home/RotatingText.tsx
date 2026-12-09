"use client"

import { useEffect, useRef } from "react"
import styles from "./RotatingText.module.css"

const typingSpeed = 60

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Each keystroke lands 30 to 90ms after the last
const keystroke = () => wait(typingSpeed + typingSpeed * (Math.random() - 0.5))

// Types phrases one after another, backspacing only as far as the next
// phrase differs from the last, and starts over when the list ends.
async function type(
  node: HTMLElement,
  phrases: string[],
  pause: number,
  isCancelled: () => boolean
) {
  while (!isCancelled()) {
    for (const phrase of phrases) {
      const current = node.textContent ?? ""
      let shared = 0
      while (shared < current.length && current[shared] === phrase[shared]) {
        shared++
      }

      for (let end = current.length - 1; end >= shared; end--) {
        node.textContent = current.slice(0, end)
        await keystroke()
        if (isCancelled()) return
      }
      for (let end = shared + 1; end <= phrase.length; end++) {
        node.textContent = phrase.slice(0, end)
        await keystroke()
        if (isCancelled()) return
      }

      await wait(pause)
      if (isCancelled()) return
    }
  }
}

export function RotatingText({
  phrases,
  pause,
}: {
  phrases: string[]
  pause: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || phrases.length === 0) return

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.textContent = phrases[0]
      return
    }

    let cancelled = false
    node.textContent = ""
    type(node, phrases, pause, () => cancelled)
    return () => {
      cancelled = true
    }
  }, [phrases, pause])

  return <div ref={ref} className={styles.typing} />
}
