import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { visionTool } from "@sanity/vision"
import { schemaTypes } from "./schemaTypes"

export default defineConfig({
  name: "default",
  title: "AllDay",
  projectId: "rgyn2yg6",
  dataset: process.env.SANITY_STUDIO_DATASET || "next",
  plugins: [structureTool(), visionTool()],
  schema: { types: schemaTypes },
})
