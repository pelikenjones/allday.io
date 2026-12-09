import type { NextConfig } from "next"

const config: NextConfig = {
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/sanity/imageLoader.ts",
  },
}

export default config
