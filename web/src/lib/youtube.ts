const idPattern = /^[\w-]{11}$/

// Accepts watch, share, embed and shorts URLs, or a bare id.
export function youtubeId(url: string) {
  if (idPattern.test(url)) return url

  try {
    const { hostname, pathname, searchParams } = new URL(url)
    const id =
      hostname === "youtu.be"
        ? pathname.split("/")[1]
        : (searchParams.get("v") ?? pathname.split("/")[2])
    return id && idPattern.test(id) ? id : null
  } catch {
    return null
  }
}
