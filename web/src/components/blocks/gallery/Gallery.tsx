"use client"

import { useRef, useState } from "react"
import { Container } from "@/components/elements/Container"
import { SanityImage } from "@/components/elements/SanityImage"
import { Wrapper } from "@/components/elements/Wrapper"
import type { BlockProps } from "../types"
import { Lightbox } from "./Lightbox"
import { useSharedLightbox } from "./LightboxProvider"
import styles from "./Gallery.module.css"

// A grid of images that open in a lightbox. Inside a LightboxProvider the
// page's shared lightbox is used instead, so these images sit in one
// carousel with the hero and any other galleries.
export function Gallery({ image }: BlockProps<"gallery">) {
  const images = (image ?? []).filter((item) => item.asset)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)

  const shared = useSharedLightbox()
  // Only hand off when the shared lightbox knows every image here, so a
  // gallery left out of it still opens on its own
  const useShared =
    shared !== null &&
    images.every((item) =>
      shared.images.some((known) => known._key === item._key)
    )

  function open(index: number) {
    if (useShared) {
      shared.open(images[index]._key)
      return
    }
    setSelected(index)
    dialog.current?.showModal()
  }

  return (
    <Wrapper hasGrid halfSpace>
      {!useShared && (
        <Lightbox
          ref={dialog}
          images={images}
          index={selected}
          onIndexChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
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
