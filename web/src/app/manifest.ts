import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AllDay",
    short_name: "AllDay",
    start_url: "/",
    background_color: "#FEFEFE",
    theme_color: "#02161E",
    display: "standalone",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  }
}
