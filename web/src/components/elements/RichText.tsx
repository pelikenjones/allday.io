import Link from "next/link"
import { PortableText, type PortableTextComponents } from "@portabletext/react"
import { stegaClean } from "next-sanity"
import type { BlockProps } from "@/components/blocks/types"
import { cn } from "@/lib/cn"
import { Button } from "./Button"
import { H1, H2, H3, H4, H5, H6 } from "./Heading"
import { YouTubePlayer } from "./YouTubePlayer"

// Rich text as the page query returns it, with button links resolved.
export type RichTextValue = NonNullable<BlockProps<"heroBasic">["text"]>

const components: PortableTextComponents = {
  block: {
    // The old site rendered an h1-sized heading as an h2 so each page keeps one h1.
    h1: ({ children }) => (
      <H1 as="h2" data-size="h1">
        {children}
      </H1>
    ),
    h2: ({ children }) => <H2>{children}</H2>,
    h3: ({ children }) => <H3>{children}</H3>,
    h4: ({ children }) => <H4>{children}</H4>,
    h5: ({ children }) => <H5>{children}</H5>,
    h6: ({ children }) => <H6>{children}</H6>,
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? ""
      return href.startsWith("/") ? (
        <Link href={href}>{children}</Link>
      ) : (
        <a href={href}>{children}</a>
      )
    },
  },
  types: {
    button: ({ value }) => <Button {...value} isTextBox />,
    youtube: ({ value }) =>
      value.url ? <YouTubePlayer url={value.url} /> : null,
  },
}

// Components are looked up by style and list type, so draft mode's stega
// characters must not end up on them.
function cleanBlocks(value: RichTextValue): RichTextValue {
  return value.map((block) =>
    block._type === "block"
      ? {
          ...block,
          style: stegaClean(block.style),
          listItem: stegaClean(block.listItem),
        }
      : block
  )
}

export function RichText({
  value,
  className,
}: {
  value: RichTextValue
  className?: string
}) {
  return (
    <div className={cn("block-content", className)}>
      <PortableText value={cleanBlocks(value)} components={components} />
    </div>
  )
}
