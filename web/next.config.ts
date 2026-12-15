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
  async headers() {
    return [
      {
        // Every image comes from cdn.sanity.io, so the hero's connection is
        // set up from scratch while the browser is still waiting on the HTML.
        // As a response header the hint lands before the body, which lets the
        // handshake overlap the server's own think time; the same tag in <head>
        // would be read at the same moment as next/image's own preload and so
        // save nothing. No crossorigin: that preload carries none either, so
        // the image is fetched in no-CORS mode and a CORS connection would be
        // pooled separately and go unused.
        source: "/((?!_next/).*)",
        headers: [
          { key: "Link", value: "<https://cdn.sanity.io>; rel=preconnect" },
        ],
      },
    ]
  },
}

export default config
