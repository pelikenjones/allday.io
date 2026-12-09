import { notFound } from "next/navigation"
import { CaseStudyView } from "@/components/views/CaseStudyView"
import { PageView } from "@/components/views/PageView"
import { client } from "@/sanity/client"
import { sanityFetch } from "@/sanity/live"
import { homePageQuery, pageQuery, pathsQuery } from "@/sanity/queries"

export async function generateStaticParams() {
  const paths = await client.fetch(pathsQuery)
  return [{ slug: [] }, ...paths.map((path) => ({ slug: path.split("/") }))]
}

export default async function Page({ params }: PageProps<"/[[...slug]]">) {
  const { slug } = await params
  const { data: page } = slug?.length
    ? await sanityFetch({
        query: pageQuery,
        params: { slug: slug.join("/") },
        stega: false,
      })
    : await sanityFetch({ query: homePageQuery, stega: false })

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
