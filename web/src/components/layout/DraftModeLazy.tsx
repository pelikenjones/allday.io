"use client"

import dynamic from "next/dynamic"

// Sanity's visual editing code is only needed in draft mode. Loaded here,
// from a client module, so it gets its own chunk.
export const DraftMode = dynamic(() =>
  import("./DraftMode").then((module) => module.DraftMode)
)
