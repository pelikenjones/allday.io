// Rewrites an unpacked `sanity dataset export` of the old studio into the
// current content model, ready for `sanity dataset import` into a fresh dataset.
// Document types can't be changed in place, hence a file-to-file transform
// rather than a migration against a live dataset. Running it on its own
// output changes nothing.
//
//   node migrations/migrate-export.ts <export>/data.ndjson <out>/data.ndjson [<older export>/data.ndjson]
//
// The February 2026 rewrite of the production dataset removed the hero that
// opened every page and case study. Pass an export from before it as the third
// argument to put those heroes back.

import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs"
import { dirname, join, resolve } from "node:path"

type Node = { [key: string]: unknown }
type Doc = Node & { _id: string; _type: string }

const documentTypes: Record<string, string> = {
  pages: "page",
  services: "service",
  caseStudies: "caseStudy",
  caseStudyCategories: "caseStudyCategory",
}

const objectTypes: Record<string, string> = {
  heroHomeV2: "heroHome",
  imageAlt: "imageWithAlt",
  figure: "imageWithAlt",
}

const SETTINGS_ID = "siteSettings"
const HOME_SLUG = "home"

const [input, output, heroSource] = process.argv.slice(2)
if (!input || !output) {
  console.error(
    "Usage: node migrations/migrate-export.ts <in.ndjson> <out.ndjson> [<older.ndjson>]"
  )
  process.exit(1)
}

function read(file: string): Doc[] {
  return readFileSync(file, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line))
}

const docs = read(input)

// The hero each document opened with before the rewrite, by document id. Back
// then `blocks` was an object wrapping the array.
const heroes = new Map<string, Node>()
for (const doc of heroSource ? read(heroSource) : []) {
  const lists = Object.values((doc.blocks as Node | undefined) ?? {})
  const first = (lists.find(Array.isArray) as Node[] | undefined)?.[0]
  if (first?._type === "heroBasic") heroes.set(doc._id, first)
}

const dropped = new Map<string, number>()
let strengthened = 0
let restored = 0

function count(what: string) {
  dropped.set(what, (dropped.get(what) ?? 0) + 1)
}

const isDraft = (id: string) => id.startsWith("drafts.")
const publishedId = (id: string) => id.replace(/^drafts\./, "")

function slugOf(doc: Doc) {
  const info = doc.pageInfo as Node | undefined
  const slug = (info?.slug ?? doc.slug) as Node | undefined
  return slug?.current as string | undefined
}

const isPage = (doc: Doc) => doc._type === "pages" || doc._type === "page"

// HelpLocal is no longer live, so its pages are not carried over.
const isHelpLocal = (doc: Doc) =>
  isPage(doc) && Boolean(slugOf(doc)?.startsWith("helplocal/"))

const ids = new Map<string, string>()
for (const doc of docs) {
  if (doc._type === "siteSettings") {
    ids.set(doc._id, isDraft(doc._id) ? `drafts.${SETTINGS_ID}` : SETTINGS_ID)
  }
}

const homeId = docs
  .filter((doc) => isPage(doc) && slugOf(doc) === "/")
  .map((doc) => publishedId(doc._id))[0]

function liftPageInfo({ pageInfo, ...doc }: Doc): Doc {
  const info = pageInfo as Node
  const slug = info.slug as Node | undefined

  if (doc._type === "service") {
    const { name, slug: legacySlug, sampleImage, serviceBlocks, ...rest } = doc
    if (name !== undefined) count("service.name")
    if (legacySlug !== undefined) count("service.slug (top level)")
    doc = {
      ...rest,
      image: sampleImage && { ...(sampleImage as Node), _type: "imageWithAlt" },
      blocks: serviceBlocks,
    }
  }

  if (doc._type === "caseStudy") {
    const { title, ...rest } = doc
    doc = { ...rest, projectType: title }
  }

  return {
    ...doc,
    title: info.pageName,
    slug: slug && {
      ...slug,
      current: slug.current === "/" ? HOME_SLUG : slug.current,
    },
  }
}

function restoreHero(doc: Doc): Doc {
  const hero = heroes.get(doc._id)
  const blocks = doc.blocks
  if (!hero || !Array.isArray(blocks) || blocks[0]?._type === "heroBasic") {
    return doc
  }
  restored++
  return { ...doc, blocks: [hero, ...blocks] }
}

function migrateSettings(doc: Doc): Doc {
  const seo = doc.globalSeo as Node | undefined
  return {
    ...doc,
    homePage: doc.homePage ?? (homeId && { _type: "reference", _ref: homeId }),
    globalSeo: seo && {
      ...seo,
      lang: typeof seo.lang === "string" ? seo.lang.toLowerCase() : seo.lang,
    },
  }
}

function walk(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(walk)
  if (!value || typeof value !== "object") return value

  let node: Node = {}
  for (const [key, child] of Object.entries(value)) node[key] = walk(child)

  const type = node._type as string | undefined
  if (type && objectTypes[type]) node._type = objectTypes[type]

  if (type === "button" && node.slug !== undefined) {
    const { slug, ...rest } = node
    node = { ...rest, link: slug }
  }

  // Left behind on empty blocks by the 2019 editor; the block itself stays.
  if (type === "block" && "placeholder" in node) {
    delete node.placeholder
    count("block.placeholder")
  }

  if (typeof node._ref === "string") {
    node._ref = ids.get(node._ref) ?? node._ref
    if (node._weak) {
      delete node._weak
      strengthened++
    }
  }

  return node
}

function migrate(doc: Doc): Doc | undefined {
  if (doc._type.startsWith("sanity.")) return doc
  if (isHelpLocal(doc)) {
    count(`${doc._id} (HelpLocal page)`)
    return undefined
  }

  let next: Doc = {
    ...doc,
    _id: ids.get(doc._id) ?? doc._id,
    _type: documentTypes[doc._type] ?? doc._type,
  }
  if (next.pageInfo) next = liftPageInfo(next)
  next = restoreHero(next)
  if (next._type === "siteSettings") next = migrateSettings(next)
  return walk(next) as Doc
}

const migrated = docs.map(migrate).filter((doc) => doc !== undefined)

const outIds = new Set(migrated.map((doc) => doc._id))
if (outIds.size !== migrated.length) throw new Error("Duplicate _id in output")

const dangling: string[] = []
JSON.stringify(migrated, (key, value) => {
  if (key === "_ref" && !outIds.has(value)) dangling.push(value)
  return value
})

mkdirSync(dirname(output), { recursive: true })
writeFileSync(
  output,
  migrated.map((doc) => JSON.stringify(doc)).join("\n") + "\n"
)

// Image fields point at files relative to the ndjson (image@file://./images/…),
// so the export's asset files travel with it.
const to = resolve(dirname(output))
for (const file of [heroSource, input]) {
  const from = file && resolve(dirname(file))
  if (!from || from === to) continue
  for (const entry of ["images", "files"]) {
    const source = join(from, entry)
    if (existsSync(source)) cpSync(source, join(to, entry), { recursive: true })
  }
}
// assets.json holds each asset's own metadata, keyed by file, so the two merge.
const assets = [heroSource, input]
  .map((file) => file && join(dirname(file), "assets.json"))
  .filter((file) => file && existsSync(file))
  .map((file) => JSON.parse(readFileSync(file as string, "utf8")))
if (assets.length) {
  writeFileSync(
    join(to, "assets.json"),
    JSON.stringify(Object.assign({}, ...assets))
  )
}

function countTypes(list: Doc[]) {
  const counts = new Map<string, number>()
  for (const doc of list)
    counts.set(doc._type, (counts.get(doc._type) ?? 0) + 1)
  return [...counts].map(([type, n]) => `${type} ${n}`).join(", ")
}

console.log(`In:  ${docs.length} documents (${countTypes(docs)})`)
console.log(`Out: ${migrated.length} documents (${countTypes(migrated)})`)
console.log(`Home page: ${homeId ?? "unchanged"}`)
console.log(`Weak references made strong: ${strengthened}`)
if (heroSource) console.log(`Heroes restored: ${restored}`)
console.log(dropped.size ? "Dropped:" : "Dropped: nothing")
for (const [what, n] of dropped) console.log(`  ${what}: ${n}`)
if (dangling.length) {
  console.error(
    `References to missing documents: ${[...new Set(dangling)].join(", ")}`
  )
  process.exitCode = 1
}
console.log(`Wrote ${output}`)
