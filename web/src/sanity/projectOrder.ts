// The order case studies page through, as on the live site. Gatsby took it
// from its own node order, which nothing in the content records, so it's
// written down here.
export const projectOrder = [
  "work/kpc-architecture",
  "work/red-ventures-careers",
  "work/red-ventures-blog",
  "work/daily-hangar",
  "work/red-ventures",
  "work/want-branding",
  "work/boom-delivery",
  "work/fords-home-builders",
  "work/tampa-dunkin",
]

export function projectNeighbours(slug: string) {
  const index = projectOrder.indexOf(slug)
  if (index === -1) return { previousSlug: "", nextSlug: "" }
  return {
    previousSlug: projectOrder[index - 1] ?? "",
    nextSlug: projectOrder[index + 1] ?? "",
  }
}
