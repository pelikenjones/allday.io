"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import type { SettingsQueryResult } from "@/sanity.types"
import { cn } from "@/lib/cn"
import { Button } from "@/components/elements/Button"
import { GridLines } from "@/components/elements/GridLines"
import { Wrapper } from "@/components/elements/Wrapper"
import { contactPath } from "@/lib/links"
import { Logo } from "./Logo"
import { SlideOutMenu } from "./SlideOutMenu"
import { DribbbleIcon, InstagramIcon, TwitterIcon } from "./SocialIcons"
import { useHeadroom } from "./useHeadroom"
import styles from "./NavBar.module.css"

type Settings = NonNullable<SettingsQueryResult>
export type NavLink = NonNullable<Settings["navLinks"]>[number]

type NavBarProps = {
  links: NavLink[]
  social: Settings["socialMediaHandle"]
}

export function NavBar({ links, social }: NavBarProps) {
  const [isOpen, setOpen] = useState(false)
  const headroomRef = useRef<HTMLDivElement>(null)
  const headroom = useHeadroom(headroomRef)

  useEffect(() => {
    if (!isOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [isOpen])

  return (
    <div role="banner" style={{ height: headroom.height }}>
      <div
        ref={headroomRef}
        className={cn(
          styles.headroom,
          styles[headroom.state],
          headroom.animated && styles.scrolled
        )}
      >
        <Wrapper
          noSpace
          theme="light-watermelly"
          zIndex={11}
          className={styles.wrapper}
        >
          <Link href="/" aria-label="AllDay home">
            <Logo className={cn(styles.logo, isOpen && styles.open)} />
          </Link>
          <header id="nav-bar" className={styles.header}>
            <GridLines />
            <nav className={styles.nav} aria-label="Main">
              <ul>
                {links.map((link) => (
                  <li
                    key={link._id}
                    className={cn(
                      link.slug?.includes("work") && styles.hasNotification
                    )}
                  >
                    {link.href === contactPath ? (
                      <Button
                        link={{ href: link.href }}
                        color="black"
                        className={styles.contactButton}
                      >
                        {link.title}
                      </Button>
                    ) : (
                      <Link href={link.href ?? "/"}>{link.title}</Link>
                    )}
                  </li>
                ))}
                <li className={styles.social}>
                  <ul>
                    {social?.dribbble && (
                      <li>
                        <a
                          href={`https://dribbble.com/${social.dribbble}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.dribbble}
                          aria-label="Dribbble"
                        >
                          <DribbbleIcon />
                        </a>
                      </li>
                    )}
                    {social?.twitter && (
                      <li>
                        <a
                          href={`https://twitter.com/${social.twitter}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.twitter}
                          aria-label="Twitter"
                        >
                          <TwitterIcon />
                        </a>
                      </li>
                    )}
                    {social?.instagram && (
                      <li>
                        <a
                          href={`https://instagram.com/${social.instagram}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.instagram}
                          aria-label="Instagram"
                        >
                          <InstagramIcon />
                        </a>
                      </li>
                    )}
                  </ul>
                </li>
              </ul>
            </nav>
          </header>
          <SlideOutMenu
            id="slide-out-menu"
            links={links}
            isOpen={isOpen}
            onNavigate={() => setOpen(false)}
          />
          <button
            type="button"
            className={cn(styles.menuButton, isOpen && styles.open)}
            aria-expanded={isOpen}
            aria-controls="slide-out-menu"
            onClick={() => setOpen(!isOpen)}
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </Wrapper>
      </div>
    </div>
  )
}
