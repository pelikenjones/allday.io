import type { SchemaTypeDefinition } from "sanity"

import { caseStudy } from "./documents/case-study"
import { caseStudyCategory } from "./documents/case-study-category"
import { page } from "./documents/page"
import { service } from "./documents/service"
import { siteSettings } from "./documents/site-settings"

import { button } from "./objects/button"
import { globalSeo } from "./objects/global-seo"
import { headingBlock } from "./objects/heading-block"
import { imageWithAlt } from "./objects/image-with-alt"
import { logo } from "./objects/logo"
import { pageBuilder } from "./objects/page-builder"
import { review } from "./objects/review"
import { richText } from "./objects/rich-text"
import { seo } from "./objects/seo"
import { socialMediaHandles } from "./objects/social-media-handles"
import { step } from "./objects/step"
import { youtube } from "./objects/youtube"

import { banner1 } from "./blocks/banner1"
import { banner2 } from "./blocks/banner2"
import { buttonsBlock } from "./blocks/buttons-block"
import { caseStudiesBlock } from "./blocks/case-studies-block"
import { formContact } from "./blocks/form-contact"
import { gallery } from "./blocks/gallery"
import { heroBasic } from "./blocks/hero-basic"
import { heroHome } from "./blocks/hero-home"
import { logoGrid } from "./blocks/logo-grid"
import { reviewsBlock } from "./blocks/reviews-block"
import { servicesBlock } from "./blocks/services-block"
import { steps } from "./blocks/steps"
import { textBlockQuarters } from "./blocks/text-block-quarters"
import { textBlockWithImage } from "./blocks/text-block-with-image"
import { twoPanelText } from "./blocks/two-panel-text"

export const schemaTypes: SchemaTypeDefinition[] = [
  page,
  service,
  caseStudy,
  caseStudyCategory,
  siteSettings,

  button,
  globalSeo,
  headingBlock,
  imageWithAlt,
  logo,
  pageBuilder,
  review,
  richText,
  seo,
  socialMediaHandles,
  step,
  youtube,

  banner1,
  banner2,
  buttonsBlock,
  caseStudiesBlock,
  formContact,
  gallery,
  heroBasic,
  heroHome,
  logoGrid,
  reviewsBlock,
  servicesBlock,
  steps,
  textBlockQuarters,
  textBlockWithImage,
  twoPanelText,
]
