import { defineEnableDraftMode } from "next-sanity/draft-mode"
import { client } from "@/sanity/client"

const token = process.env.SANITY_API_READ_TOKEN
const enableDraftMode = defineEnableDraftMode({
  client: client.withConfig({ token }),
})

// Called by the Presentation tool. It checks a secret stored in Sanity, which
// takes a token, so without one draft mode is simply not available.
export function GET(request: Request) {
  if (!token) return new Response("Draft mode is not set up", { status: 404 })
  return enableDraftMode.GET(request)
}
