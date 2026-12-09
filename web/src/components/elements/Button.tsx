import type { MouseEventHandler, ReactNode } from "react"
import Link from "next/link"
import { cn } from "@/lib/cn"
import styles from "./Button.module.css"

export type ButtonColor =
  "black" | "white" | "seal" | "watermelly" | "pulp" | "aloe"

// The shape of a `button` from the page query, with `link` resolved to a path.
export type ButtonData = {
  text?: string | null
  link?: { href: string | null } | null
  url?: string | null
  openNew?: boolean | null
  color?: ButtonColor | null
  isGhost?: boolean | null
  isOnDark?: boolean | null
}

type ButtonProps = ButtonData & {
  // Spaces the button off the paragraph above when it sits in rich text
  isTextBox?: boolean
  type?: "button" | "submit"
  onClick?: MouseEventHandler
  className?: string
  children?: ReactNode
}

// A page on this site, another URL, or a plain <button> when there's neither.
export function Button({
  text,
  link,
  url,
  openNew,
  color,
  isGhost,
  isOnDark,
  isTextBox,
  type = "button",
  onClick,
  className,
  children,
}: ButtonProps) {
  const classNames = cn(
    styles.button,
    color && styles.colored,
    color && styles[color],
    isGhost && styles.ghost,
    isOnDark && styles.onDark,
    isTextBox && styles.textBox,
    className
  )
  const content = children ?? text

  if (link?.href && !openNew) {
    return (
      <Link
        data-button
        href={link.href}
        className={classNames}
        onClick={onClick}
      >
        {content}
      </Link>
    )
  }

  const href = link?.href || url
  if (href) {
    return (
      <a
        data-button
        href={href}
        target={openNew ? "_blank" : undefined}
        rel={openNew ? "noreferrer" : undefined}
        className={classNames}
        onClick={onClick}
      >
        {content}
      </a>
    )
  }

  return (
    <button data-button type={type} className={classNames} onClick={onClick}>
      {content}
    </button>
  )
}
