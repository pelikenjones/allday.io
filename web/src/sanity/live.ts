import "server-only"
import { defineLive } from "next-sanity/live"
import { client } from "./client"

// The dataset is public-read, so the token is only needed for draft mode.
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: process.env.SANITY_API_READ_TOKEN || false,
  browserToken: false,
})
