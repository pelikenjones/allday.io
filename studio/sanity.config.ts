import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { visionTool } from "@sanity/vision"
import { colorInput } from "@sanity/color-input"
import { schemaTypes } from "./schemaTypes"
import { structure } from "./structure"

export default defineConfig({
  name: "default",
  title: "AllDay",
  projectId: "rgyn2yg6",
  dataset: process.env.SANITY_STUDIO_DATASET || "next",
  plugins: [structureTool({ structure }), visionTool(), colorInput()],
  schema: { types: schemaTypes },
  document: {
    // Registering the singleton removes its create and duplicate options;
    // delete has to go separately.
    singletons: ["siteSettings"],
    actions: (prev, { singleton }) =>
      singleton ? prev.filter(({ action }) => action !== "delete") : prev,
  },
})
