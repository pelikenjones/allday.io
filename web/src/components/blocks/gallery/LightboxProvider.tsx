"use client"

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react"
import type { SanityImageData } from "@/components/elements/SanityImage"
import { Lightbox } from "./Lightbox"

export type LightboxImage = SanityImageData & { _key: string }

type SharedLightbox = {
  // Every image in the shared carousel, in page order
  images: LightboxImage[]
  // Open the lightbox on the image with this key; a no-op for unknown keys
  open: (key: string) => void
}

const SharedLightboxContext = createContext<SharedLightbox | null>(null)

// The shared lightbox above this component, or null when it renders on its
// own and should keep a lightbox of its own
export function useSharedLightbox() {
  return useContext(SharedLightboxContext)
}

type LightboxProviderProps = {
  images: LightboxImage[]
  label?: string
  children: ReactNode
}

// One lightbox for every image-opening block beneath it, so the hero and
// the galleries of a page step through a single carousel
export function LightboxProvider({
  images,
  label = "Project images",
  children,
}: LightboxProviderProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<number | null>(null)

  const value = useMemo<SharedLightbox>(
    () => ({
      images,
      open(key) {
        const index = images.findIndex((image) => image._key === key)
        if (index === -1) return
        setSelected(index)
        dialog.current?.showModal()
      },
    }),
    [images]
  )

  return (
    <SharedLightboxContext value={value}>
      {children}
      <Lightbox
        ref={dialog}
        images={images}
        index={selected}
        onIndexChange={setSelected}
        onClose={() => setSelected(null)}
        label={label}
      />
    </SharedLightboxContext>
  )
}
