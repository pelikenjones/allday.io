"use client"

import { useRef, useState } from "react"
import { Container } from "@/components/elements/Container"
import { SanityImage } from "@/components/elements/SanityImage"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import { Lightbox } from "./Lightbox"
import styles from "./Gallery.module.css"

export function Gallery({ image }: BlockProps<"gallery">) {
  const images = (image ?? []).filter((item) => item.asset)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)

  function open(index: number) {
    setSelected(index)
    dialog.current?.showModal()
  }

  return (
    <Wrapper hasGrid halfSpace>
      <Lightbox
        ref={dialog}
        images={images}
        index={selected}
        onIndexChange={setSelected}
        onClose={() => setSelected(null)}
      />
      <Container className={styles.gallery}>
        {images.map((item, index) => (
          <button
            key={item._key}
            type="button"
            className={styles.item}
            aria-label={
              item.alt || `Open image ${index + 1} of ${images.length}`
            }
            onClick={() => open(index)}
          >
            <span className={styles.frame}>
              <SanityImage
                image={item}
                alt=""
                sizes={
                  index === 0
                    ? "(min-width: 75em) 1200px, 100vw"
                    : "(min-width: 48em) 600px, 100vw"
                }
                className={styles.picture}
              />
            </span>
          </button>
        ))}
      </Container>
    </Wrapper>
  )
}
