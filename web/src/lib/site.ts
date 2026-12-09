export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://allday.io"

// Netlify sets CONTEXT to "production" only for the production branch, so
// branch deploys and previews are never indexed.
export const isProduction = process.env.CONTEXT === "production"
