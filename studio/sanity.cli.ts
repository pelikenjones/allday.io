import { defineCliConfig } from "sanity/cli"

export default defineCliConfig({
  api: {
    projectId: "rgyn2yg6",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  deployment: {
    appId: "ad3f65e6ba1675ece48724fd",
  },
  typegen: {
    path: "../web/src/**/*.{ts,tsx}",
    schema: "./schema.json",
    generates: "../web/sanity.types.ts",
  },
})
