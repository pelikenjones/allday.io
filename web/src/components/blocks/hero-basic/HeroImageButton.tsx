"use client"

import { type CSSProperties, useRef, useState } from "react"
import {
  SanityImage,
  type SanityImageData,
} from "@/components/elements/SanityImage"
import { Lightbox } from "../gallery/Lightbox"
import { useSharedLightbox } from "../gallery/LightboxProvider"
import styles from "./HeroBasic.module.css"

type HeroImageButtonProps = {
  image: SanityImageData
  // Plain-text label for the button, with any stega encoding stripped
  label: string
  className?: string
  style?: CSSProperties
  sizes: string
  imageStyle?: CSSProperties
}

// The hero image, which opens at full size in the gallery's lightbox when
// clicked. The button fills its container so the layout is unchanged.
// Inside a LightboxProvider the page's shared lightbox is used instead, so
// the hero sits in one carousel with the gallery images.
export function HeroImageButton({
  image,
  label,
  className,
  style,
  sizes,
  imageStyle,
}: HeroImageButtonProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  // The page's LightboxProvider lists the hero under its asset id too, so
  // the two keys must stay in step
  const key = image.asset?._id ?? "hero"
  const images = [{ ...image, _key: key }]

  const shared = useSharedLightbox()
  // Only hand off to the shared lightbox when it knows this image; a second
  // hero on the page keeps a lightbox of its own
  const useShared =
    shared !== null && shared.images.some((item) => item._key === key)

  function open() {
    if (useShared) {
      shared.open(key)
      return
    }
    setSelected(0)
    dialog.current?.showModal()
  }

  return (
    <>
      <div className={className} style={style}>
        <button
          type="button"
          className={styles.imageButton}
          aria-label={label}
          onClick={open}
        >
          <SanityImage
            image={image}
            fill
            sizes={sizes}
            loading="eager"
            fetchPriority="high"
            style={imageStyle}
          />
        </button>
      </div>
      {/* A sibling of the image box, so its `img` styles don't reach the
          lightbox's picture */}
      {!useShared && (
        <Lightbox
          ref={dialog}
          images={images}
          index={selected}
          onIndexChange={setSelected}
          onClose={() => setSelected(null)}
          label="Image"
        />
      )}
    </>
  )
}
