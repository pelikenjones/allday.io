"use client"

import { useRef, useState } from "react"
import { PlayButton } from "./PlayButton"
import { YouTubePlayer } from "./YouTubePlayer"
import styles from "./VideoPopup.module.css"

// Fills its positioned parent with a clickable cover and play button. The
// video loads only while the dialog is open.
export function VideoPopup({ url }: { url: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)

  function show() {
    setOpen(true)
    dialog.current?.showModal()
  }

  return (
    <>
      <button
        type="button"
        className={styles.cover}
        aria-label="Play video"
        onClick={show}
      >
        <PlayButton center className={styles.playButton} />
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Video"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className={styles.modal}>
          <button
            type="button"
            className={styles.close}
            aria-label="Close video"
            onClick={() => dialog.current?.close()}
          >
            <svg
              className="vid-close-icon"
              width="28"
              height="28"
              viewBox="0 0 36 36"
              aria-hidden="true"
            >
              <path d="M28.5 9.62L26.38 7.5 18 15.88 9.62 7.5 7.5 9.62 15.88 18 7.5 26.38l2.12 2.12L18 20.12l8.38 8.38 2.12-2.12L20.12 18z" />
            </svg>
          </button>
          {open && <YouTubePlayer url={url} autoplay />}
        </div>
      </dialog>
    </>
  )
}
