import type { CSSProperties } from "react"
import Link from "next/link"
import { Container } from "@/components/elements/Container"
import { Wrapper } from "@/components/elements/Wrapper"
import styles from "./Pagination.module.css"

export type PaginationTarget = {
  title: string | null
  href: string | null
  color: string | null
} | null

function BackArrow() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M0 0h24v24H0z" fill="none" />
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
    </svg>
  )
}

function ForwardArrow() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M0 0h24v24H0z" fill="none" />
      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
    </svg>
  )
}

function PaginationLink({
  target,
  label,
  rel,
}: {
  target: NonNullable<PaginationTarget>
  label: string
  rel: "prev" | "next"
}) {
  return (
    <Link
      href={target.href ?? "/"}
      rel={rel}
      className={styles.link}
      style={
        target.color
          ? ({ "--hover-color": target.color } as CSSProperties)
          : undefined
      }
    >
      {rel === "prev" && <BackArrow />}
      <div>
        <span className={styles.title}>{target.title}</span>
        <span className={styles.label}>{label}</span>
      </div>
      {rel === "next" && <ForwardArrow />}
    </Link>
  )
}

// Links to the neighbouring case studies, each highlighting in its own colour.
export function Pagination({
  previous,
  next,
}: {
  previous: PaginationTarget
  next: PaginationTarget
}) {
  return (
    <Wrapper hasGrid>
      <Container>
        <nav className={styles.pagination} aria-label="Projects">
          <ul>
            {previous?.href && (
              <li className={styles.previous}>
                <PaginationLink
                  target={previous}
                  label="Previous Project"
                  rel="prev"
                />
              </li>
            )}
            {next?.href && (
              <li className={styles.next}>
                <PaginationLink target={next} label="Next Project" rel="next" />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </Wrapper>
  )
}
