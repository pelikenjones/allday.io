import { youtubeId } from "@/lib/youtube"
import styles from "./YouTubePlayer.module.css"

type YouTubePlayerProps = {
  url: string
  autoplay?: boolean
}

// A responsive 16:9 player. The iframe only loads once it is near the viewport.
export function YouTubePlayer({ url, autoplay }: YouTubePlayerProps) {
  const id = youtubeId(url)
  if (!id) return null

  const params = new URLSearchParams({ color: "white" })
  if (autoplay) params.set("autoplay", "1")

  return (
    <div className={styles.player}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
        title="YouTube video player"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}
