"use client"

import dynamic from "next/dynamic"

// Its hook brings all of Sanity's visual editing code, which only draft mode
// needs. Loaded here, from a client module, so it gets its own chunk.
export const DisableDraftMode = dynamic(() =>
  import("./DisableDraftMode").then((module) => module.DisableDraftMode)
)
