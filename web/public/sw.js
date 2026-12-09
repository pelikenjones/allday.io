// The old Gatsby site registered a caching service worker at this URL.
// Returning visitors still have it, so this version removes itself and
// the caches it filled, then reloads open tabs to get the new site.
self.addEventListener("install", () => self.skipWaiting())

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister()
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      const clients = await self.clients.matchAll({ type: "window" })
      clients.forEach((client) => client.navigate(client.url))
    })()
  )
})
