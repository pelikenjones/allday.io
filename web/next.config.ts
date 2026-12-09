import type { NextConfig } from "next"

const config: NextConfig = {
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/sanity/imageLoader.ts",
  },
  env: {
    BUILD_TIME: new Date().toISOString(),
  },
  async redirects() {
    return [{ source: "/home", destination: "/", permanent: true }]
  },
}

export default config
