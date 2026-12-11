import "server-only"
import { defineLive } from "next-sanity/live"
import { client } from "./client"

// The dataset is public-read, so the token is only needed for draft mode:
// on the server to fetch drafts, and in a draft mode session's browser to
// listen for changes to them. It should have Viewer rights and no more.
const token = process.env.SANITY_API_READ_TOKEN || false

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
})
