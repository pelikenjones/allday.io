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

const pageFields = /* groq */ `
  _id,
  _type,
  title,
  "slug": slug.current,
  _type == "caseStudy" => {
    "color": color.hex
  },
  blocks[]{
    ...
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

export const projectPaginationQuery = defineQuery(`
  {
    "previous": *[_type == "caseStudy" && slug.current == $previousSlug][0]{
      title,
      "color": color.hex,
      ${href}
    },
    "next": *[_type == "caseStudy" && slug.current == $nextSlug][0]{
      title,
      "color": color.hex,
      ${href}
    }
  }
`)
