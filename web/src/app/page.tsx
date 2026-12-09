import { defineQuery } from "next-sanity"
import { sanityFetch } from "@/sanity/live"

const settingsQuery = defineQuery(
  `*[_type == "siteSettings"][0]{"title": globalSeo.title}`
)

type Settings = { title: string | null } | null

export default async function Home() {
  // Cast until TypeGen output exists
  const { data } = await sanityFetch({ query: settingsQuery })
  const settings = data as Settings
  return <h1>{settings?.title}</h1>
}
