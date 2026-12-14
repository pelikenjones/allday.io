import { defineConfig } from "sanity"
import { presentationTool } from "sanity/presentation"
import { structureTool } from "sanity/structure"
import { visionTool } from "@sanity/vision"
import { colorInput } from "@sanity/color-input"
import { locations } from "./locations"
import { schemaTypes } from "./schemaTypes"
import { structure } from "./structure"

export default defineConfig({
  name: "default",
  title: "AllDay",
  projectId: "rgyn2yg6",
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [
    structureTool({ structure }),
    presentationTool({
      previewUrl: {
        origin:
          process.env.SANITY_STUDIO_PREVIEW_URL || "http://localhost:3000",
        previewMode: { enable: "/api/draft-mode/enable" },
      },
      resolve: { locations },
    }),
    visionTool(),
    colorInput(),
  ],
  schema: { types: schemaTypes },
  document: {
    // Registering the singleton removes its create and duplicate options.
    // Delete and unpublish have to go separately: the site needs the settings.
    singletons: ["siteSettings"],
    actions: (prev, { singleton }) =>
      singleton
        ? prev.filter(
            ({ action }) => action !== "delete" && action !== "unpublish"
          )
        : prev,
  },
})
