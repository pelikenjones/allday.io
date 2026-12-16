import { stegaClean } from "next-sanity"
import { Container } from "@/components/elements/Container"
import { H1, SubHeading } from "@/components/elements/Heading"
import { RichText } from "@/components/elements/RichText"
import { Wrapper } from "@/components/elements/Wrapper"
import { cn } from "@/lib/cn"
import type { BlockProps } from "../types"
import styles from "./HeroBasic.module.css"
import { HeroImageButton } from "./HeroImageButton"

export function HeroBasic({
  headingBlock,
  text,
  image,
  imagePosition: rawImagePosition,
  isDark,
}: BlockProps<"heroBasic">) {
  const imagePosition = stegaClean(rawImagePosition)
  const theme = isDark ? "dark-base" : "base"
  const hasImage = Boolean(image?.asset)

  const copy = (
    <>
      {headingBlock?.subHeading && (
        <SubHeading className={styles.subHeading}>
          {headingBlock.subHeading}
        </SubHeading>
      )}
      {headingBlock?.heading && (
        <H1 className={styles.title}>{headingBlock.heading}</H1>
      )}
      {text && (
        <div className={styles.text}>
          <RichText value={text} />
        </div>
      )}
    </>
  )

  function heroImage(className?: string, aspectRatio?: string) {
    if (!image?.asset) return null
    const { width, height } = image.asset.metadata?.dimensions ?? {}
    const isSide = imagePosition === "left" || imagePosition === "right"
    const alt = image.alt ? stegaClean(image.alt) : ""

    return (
      <HeroImageButton
        image={image}
        label={alt ? `View image: ${alt}` : "View image"}
        className={cn(styles.image, className)}
        style={{ aspectRatio: aspectRatio ?? `${width ?? 1} / ${height ?? 1}` }}
        // Beside the copy the picture is shown whole inside its half, so it
        // is never wider than the column
        sizes={isSide ? "(min-width: 48em) 50vw, 100vw" : "100vw"}
        // A contained picture sits in the middle of its column; the
        // hotspot only matters when the picture is cropped
        imageStyle={isSide ? { objectPosition: "center" } : undefined}
      />
    )
  }

  if (!hasImage) {
    return (
      <Wrapper hasGrid theme={theme}>
        <Container className={styles.container}>{copy}</Container>
      </Wrapper>
    )
  }

  if (imagePosition === "fullSpan") {
    return (
      <Wrapper hasGrid noSpaceBottom theme={theme}>
        <Container className={styles.container}>{copy}</Container>
        {/* Its height is fixed, so its width must not follow the ratio */}
        {heroImage(styles.fullSpanImage, "auto")}
      </Wrapper>
    )
  }

  if (imagePosition === "left" || imagePosition === "right") {
    return (
      <Wrapper
        hasGrid
        noSpace
        theme={theme}
        className={cn(
          styles.sideBySide,
          imagePosition === "left" ? styles.imageLeft : styles.imageRight
        )}
      >
        <Container className={styles.container}>
          <div>{copy}</div>
        </Container>
        {heroImage(styles.sideImage)}
      </Wrapper>
    )
  }

  if (imagePosition === "center") {
    return (
      <Wrapper hasGrid theme={theme}>
        <Container className={cn(styles.container, styles.centered)}>
          <div className={styles.copy}>{copy}</div>
          {heroImage(styles.centerImage, "16 / 9")}
        </Container>
      </Wrapper>
    )
  }

  return (
    <Wrapper hasGrid theme={theme}>
      <Container className={styles.container}>{copy}</Container>
      {heroImage()}
    </Wrapper>
  )
}
