import { defineLocations } from "sanity/presentation"

// Slugs hold the full path, and the home page is served at the root.
const route = defineLocations({
  select: { title: "title", slug: "slug.current" },
  resolve: (doc) => ({
    locations: doc?.slug
      ? [
          {
            title: doc.title || "Untitled",
            href: doc.slug === "home" ? "/" : `/${doc.slug}/`,
          },
        ]
      : [],
  }),
})

export const locations = { page: route, service: route, caseStudy: route }
