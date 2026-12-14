import { defineQuery } from "next-sanity"

// Paths end in a slash to match `trailingSlash`, and the home page is "/".
const href = /* groq */ `
  "href": select(
    _id == *[_id == "siteSettings"][0].homePage._ref => "/",
    "/" + slug.current + "/"
  )
`

// For block queries: what SanityImage and Button expect.
export const imageFields = /* groq */ `
  asset->{
    _id,
    metadata {
      lqip,
      isOpaque,
      dimensions { width, height }
    }
  },
  crop,
  hotspot,
  alt
`

export const buttonFields = /* groq */ `
  text,
  link->{ ${href} },
  url,
  openNew,
  color,
  isGhost,
  isOnDark
`

// Rich text can hold buttons, whose links need resolving.
const richText = /* groq */ `[]{
  ...,
  _type == "button" => { ${buttonFields} }
}`

const blockFields = /* groq */ `
  ...,
  _type == "heroHome" => {
    text${richText},
    imageLeft{ ${imageFields} },
    button{ ${buttonFields} }
  },
  _type == "heroBasic" => {
    text${richText},
    image{ ${imageFields} }
  },
  _type == "banner1" => {
    button{ ${buttonFields} }
  },
  _type == "banner2" => {
    button{ ${buttonFields} }
  },
  _type == "servicesBlock" => {
    services[]->{
      _id,
      title,
      ${href},
      image{ ${imageFields} }
    },
    button{ ${buttonFields} }
  },
  _type == "caseStudiesBlock" => {
    // The block picks which case studies show; the studio's list orders them.
    "caseStudies": caseStudies[]-> | order(orderRank asc) {
      _id,
      title,
      projectType,
      excerpt,
      "color": color.hex,
      ${href},
      image{ ${imageFields} }
    },
    button{ ${buttonFields} }
  },
  _type == "reviewsBlock" => {
    button{ ${buttonFields} }
  },
  _type == "gallery" => {
    image[]{ _key, ${imageFields} }
  },
  _type == "twoPanelText" => {
    leftText${richText},
    rightText${richText}
  },
  _type == "textBlockWithImage" => {
    text${richText},
    image{ ${imageFields} }
  },
  _type == "textBlockQuarters" => {
    text${richText}
  },
  _type == "logoGrid" => {
    logos[]{
      ...,
      image{ ${imageFields}, "isSvg": asset->mimeType == "image/svg+xml" }
    },
    button{ ${buttonFields} }
  },
  _type == "buttonsBlock" => {
    buttons[]{ _key, ${buttonFields} }
  },
  _type == "formContact" => {
    sidebarText${richText}
  },
  _type == "steps" => {
    steps[]{
      ...,
      text${richText}
    }
  }
`

const pageFields = /* groq */ `
  _id,
  _type,
  title,
  "slug": slug.current,
  seo{
    title,
    description,
    keywords,
    index,
    follow,
    image{ ${imageFields} }
  },
  _type == "caseStudy" => {
    "color": color.hex
  },
  blocks[]{
    ${blockFields}
  }
`

export const settingsQuery = defineQuery(`
  *[_id == "siteSettings"][0]{
    navLinks[]->{
      _id,
      title,
      "slug": slug.current,
      ${href}
    },
    socialMediaHandle
  }
`)

export const globalSeoQuery = defineQuery(`
  *[_id == "siteSettings"][0]{
    "twitter": socialMediaHandle.twitter,
    globalSeo{
      title,
      description,
      lang,
      image{ ${imageFields} }
    }
  }
`)

export const homePageQuery = defineQuery(`
  *[_id == "siteSettings"][0].homePage->{
    ${pageFields}
  }
`)

export const pageQuery = defineQuery(`
  *[_type in ["page", "service", "caseStudy"] && slug.current == $slug][0]{
    ${pageFields}
  }
`)

export const pathsQuery = defineQuery(`
  *[
    _type in ["page", "service", "caseStudy"]
    && defined(slug.current)
    && _id != *[_id == "siteSettings"][0].homePage._ref
  ].slug.current
`)

export const sitemapQuery = defineQuery(`
  *[_type in ["page", "service", "caseStudy"] && defined(slug.current)]{
    ${href},
    _updatedAt
  }
`)

// The case studies either side of this one, in the order set in the studio.
export const projectPaginationQuery = defineQuery(`
  *[_type == "caseStudy" && slug.current == $slug][0]{
    "previous": *[
      _type == "caseStudy" && defined(slug.current) && orderRank < ^.orderRank
    ] | order(orderRank desc)[0]{
      title,
      "color": color.hex,
      ${href}
    },
    "next": *[
      _type == "caseStudy" && defined(slug.current) && orderRank > ^.orderRank
    ] | order(orderRank asc)[0]{
      title,
      "color": color.hex,
      ${href}
    }
  }
`)
