import type { Metadata } from "next"
import { notFound } from "next/navigation"
import type { StegaCleaned } from "next-sanity"
import { CaseStudyView } from "@/components/views/CaseStudyView"
import { PageView } from "@/components/views/PageView"
import { client } from "@/sanity/client"
import { sanityFetch } from "@/sanity/live"
import {
  globalSeoQuery,
  homePageQuery,
  pageQuery,
  pathsQuery,
} from "@/sanity/queries"
import { buildMetadata } from "@/sanity/seo"

export async function generateStaticParams() {
  const paths = await client.fetch(pathsQuery)
  return [{ slug: [] }, ...paths.map((path) => ({ slug: path.split("/") }))]
}

// Stega only appends invisible characters to strings, and only in draft mode.
// Fields that drive logic are cleaned where they are used, so the types stay
// the plain TypeGen ones.
async function fetchPage(slug: string[] | undefined) {
  const { data } = slug?.length
    ? await sanityFetch({
        query: pageQuery,
        params: { slug: slug.join("/") },
      })
    : await sanityFetch({ query: homePageQuery })
  return data as StegaCleaned<typeof data>
}

export async function generateMetadata({
  params,
}: PageProps<"/[[...slug]]">): Promise<Metadata> {
  const { slug } = await params
  const [page, { data: settings }] = await Promise.all([
    fetchPage(slug),
    sanityFetch({ query: globalSeoQuery, stega: false }),
  ])

  return buildMetadata({
    seo: page?.seo,
    settings,
    path: slug?.length ? `/${slug.join("/")}/` : "/",
  })
}

export default async function Page({ params }: PageProps<"/[[...slug]]">) {
  const { slug } = await params
  const page = await fetchPage(slug)

  if (!page) notFound()

  if (page._type === "caseStudy") {
    return (
      <CaseStudyView
        slug={page.slug ?? ""}
        color={page.color}
        blocks={page.blocks}
      />
    )
  }

  return <PageView blocks={page.blocks} />
}
