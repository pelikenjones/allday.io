import { Banner1 } from "./banner1/Banner1"
import { Banner2 } from "./banner2/Banner2"
import { BlockPlaceholder } from "./BlockPlaceholder"
import { ButtonsBlock } from "./buttons-block/ButtonsBlock"
import { CaseStudiesBlock } from "./case-studies-block/CaseStudiesBlock"
import { FormContact } from "./form-contact/FormContact"
import { Gallery } from "./gallery/Gallery"
import { HeroBasic } from "./hero-basic/HeroBasic"
import { HeroHome } from "./hero-home/HeroHome"
import { LogoGrid } from "./logo-grid/LogoGrid"
import { ReviewsBlock } from "./reviews-block/ReviewsBlock"
import { ServicesBlock } from "./services-block/ServicesBlock"
import { Steps } from "./steps/Steps"
import { TextBlockQuarters } from "./text-block-quarters/TextBlockQuarters"
import { TextBlockWithImage } from "./text-block-with-image/TextBlockWithImage"
import { TwoPanelText } from "./two-panel-text/TwoPanelText"
import type { Block, BlockType } from "./types"

type PageBuilderProps = {
  blocks: Block[] | null
  // Block types this template never rendered on the old site
  skip?: BlockType[]
}

export function PageBuilder({ blocks, skip = [] }: PageBuilderProps) {
  return blocks
    ?.filter((block) => !skip.includes(block._type))
    .map((block) => <PageBlock key={block._key} block={block} />)
}

function PageBlock({ block }: { block: Block }) {
  switch (block._type) {
    // Each built block gets a case here that spreads the block into its
    // component, which takes BlockProps<"thatType">.
    case "heroHome":
      return <HeroHome {...block} />
    case "heroBasic":
      return <HeroBasic {...block} />
    case "banner1":
      return <Banner1 {...block} />
    case "banner2":
      return <Banner2 {...block} />
    case "steps":
      return <Steps {...block} />
    case "twoPanelText":
      return <TwoPanelText {...block} />
    case "textBlockQuarters":
      return <TextBlockQuarters {...block} />
    case "servicesBlock":
      return <ServicesBlock {...block} />
    case "caseStudiesBlock":
      return <CaseStudiesBlock {...block} />
    case "reviewsBlock":
      return <ReviewsBlock {...block} />
    case "logoGrid":
      return <LogoGrid {...block} />
    case "textBlockWithImage":
      return <TextBlockWithImage {...block} />
    case "gallery":
      return <Gallery {...block} />
    case "buttonsBlock":
      return <ButtonsBlock {...block} />
    case "formContact":
      return <FormContact {...block} />
    default:
      return <BlockPlaceholder block={block} />
  }
}
