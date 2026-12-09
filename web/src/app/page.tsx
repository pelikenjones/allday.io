import { defineQuery } from "next-sanity"
import { sanityFetch } from "@/sanity/live"

const settingsQuery = defineQuery(
  `*[_type == "siteSettings"][0]{"title": globalSeo.title}`
)

export default async function Home() {
  const { data } = await sanityFetch({ query: settingsQuery })
  return <h1>{data?.title}</h1>
}
