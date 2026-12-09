"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/cn"
import { Button } from "@/components/elements/Button"
import { GridLines } from "@/components/elements/GridLines"
import { contactPath } from "@/lib/links"
import type { NavLink } from "./NavBar"
import styles from "./SlideOutMenu.module.css"

type SlideOutMenuProps = {
  id: string
  links: NavLink[]
  isOpen: boolean
  onNavigate: () => void
}

export function SlideOutMenu({
  id,
  links,
  isOpen,
  onNavigate,
}: SlideOutMenuProps) {
  const pathname = usePathname()

  return (
    <div
      id={id}
      data-theme="dark-base"
      className={cn(styles.menu, isOpen && styles.open)}
    >
      <GridLines />
      <nav aria-label="Menu">
        <ul>
          {links.map((link) => (
            <li key={link._id}>
              <Link
                href={link.href ?? "/"}
                className={cn(link.href === pathname && styles.active)}
                onClick={onNavigate}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
        <Button
          link={{ href: contactPath }}
          color="watermelly"
          className={styles.startButton}
          onClick={onNavigate}
        >
          Start A Project!
        </Button>
      </nav>
    </div>
  )
}
