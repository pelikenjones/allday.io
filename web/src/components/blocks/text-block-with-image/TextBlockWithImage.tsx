import { stegaClean } from "next-sanity"
import { Container } from "@/components/elements/Container"
import { RichText } from "@/components/elements/RichText"
import { Wrapper } from "@/components/elements/Wrapper"
import { cn } from "@/lib/cn"
import type { BlockProps } from "../types"
import { BlockImage } from "./BlockImage"
import { VideoHolder } from "./VideoHolder"
import styles from "./TextBlockWithImage.module.css"

type Props = BlockProps<"textBlockWithImage">

// The image, under a play button when the block has a video.
function Media({
  image,
  video,
  sizes,
  ratio,
}: {
  image: NonNullable<Props["image"]>
  video: Props["video"]
  sizes: string
  ratio?: number
}) {
  const picture = (
    <BlockImage
      image={image}
      ratio={video?.url ? undefined : ratio}
      sizes={sizes}
      className={styles.image}
    />
  )
  return video?.url ? (
    <VideoHolder url={video.url} className={styles.holder}>
      {picture}
    </VideoHolder>
  ) : (
    picture
  )
}

export function TextBlockWithImage({
  text,
  image,
  video,
  imagePosition: rawImagePosition,
  isDark,
}: Props) {
  const imagePosition = stegaClean(rawImagePosition)
  const theme = isDark ? "dark-base" : "base"

  // A video needs an image to sit on
  if (!image?.asset) {
    return (
      <Wrapper hasGrid noSpaceTop theme={theme}>
        <Container className={styles.container}>
          {text && (
            <div className={cn(styles.text, styles.thin)}>
              <RichText value={text} />
            </div>
          )}
        </Container>
      </Wrapper>
    )
  }

  const body = text && (
    <div className={styles.text}>
      <RichText value={text} />
    </div>
  )

  if (imagePosition === "fullSpan") {
    return (
      <Wrapper hasGrid theme={theme} className={styles.fullSpan}>
        <Container className={styles.container}>{body}</Container>
        <Media image={image} video={video} sizes="100vw" />
      </Wrapper>
    )
  }

  if (imagePosition === "left" || imagePosition === "right") {
    // Under 62em the half-width column is tall, so the covering image is
    // shown wider than the column
    const picture = (
      <Media
        image={image}
        video={video}
        sizes="(min-width: 62em) 50vw, 100vw"
      />
    )
    return (
      <Wrapper
        hasGrid
        theme={theme}
        className={cn(styles.sides, imagePosition === "left" && styles.left)}
      >
        {imagePosition === "left" && picture}
        <Container className={styles.container}>
          <div>{body}</div>
        </Container>
        {imagePosition === "right" && picture}
      </Wrapper>
    )
  }

  return (
    <Wrapper hasGrid theme={theme}>
      <Container className={cn(styles.container, styles.centered)}>
        <div className={styles.centeredText}>{body}</div>
        <Media
          image={image}
          video={video}
          sizes="(min-width: 75em) 1200px, 100vw"
          ratio={56.25}
        />
      </Container>
    </Wrapper>
  )
}
