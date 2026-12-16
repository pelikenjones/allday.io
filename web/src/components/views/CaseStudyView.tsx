import { PageBuilder } from "@/components/blocks/PageBuilder"
import {
  type LightboxImage,
  LightboxProvider,
} from "@/components/blocks/gallery/LightboxProvider"
import type { Block } from "@/components/blocks/types"
import { ColorWrap } from "@/components/elements/ColorWrap"
import { Wrapper } from "@/components/elements/Wrapper"
import { sanityFetch } from "@/sanity/live"
import { projectPaginationQuery } from "@/sanity/queries"
import { Pagination } from "./Pagination"

type CaseStudyViewProps = {
  slug: string
  color: string | null
  blocks: Block[] | null
}

// Every image the page's blocks open in a lightbox, in page order: the
// first hero's image, then each gallery's images. Keys are unique so the
// shared lightbox can find an image by the key its block opens it with.
function lightboxImages(blocks: Block[] | null): LightboxImage[] {
  const images: LightboxImage[] = []
  const seen = new Set<string>()
  const add = (image: LightboxImage) => {
    if (seen.has(image._key)) return
    seen.add(image._key)
    images.push(image)
  }

  // The hero goes by its asset id, as HeroImageButton keys it
  const hero = blocks?.find((block) => block._type === "heroBasic")
  if (hero?.image?.asset) {
    add({ ...hero.image, _key: hero.image.asset._id })
  }

  for (const block of blocks ?? []) {
    if (block._type !== "gallery") continue
    for (const image of block.image ?? []) {
      if (image.asset) add(image)
    }
  }

  return images
}

// Case studies take their theme from the brand colour, and never rendered steps.
export async function CaseStudyView({
  slug,
  color,
  blocks,
}: CaseStudyViewProps) {
  const { data: pagination } = await sanityFetch({
    query: projectPaginationQuery,
    params: { slug },
    stega: false,
  })

  return (
    <Wrapper hasGrid noSpace>
      <ColorWrap color={color}>
        {/* One lightbox for the hero and the galleries, so they step through
            a single carousel */}
        <LightboxProvider images={lightboxImages(blocks)}>
          <PageBuilder blocks={blocks} skip={["steps"]} />
        </LightboxProvider>
        <Pagination
          previous={pagination?.previous ?? null}
          next={pagination?.next ?? null}
        />
      </ColorWrap>
    </Wrapper>
  )
}
