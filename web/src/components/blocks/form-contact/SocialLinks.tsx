import type { SettingsQueryResult } from "@/sanity.types"
import {
  DribbbleIcon,
  InstagramIcon,
  TwitterIcon,
} from "@/components/layout/SocialIcons"
import { FacebookIcon, LinkedInIcon } from "./SocialIcons"
import styles from "./SocialLinks.module.css"

type Handles = NonNullable<SettingsQueryResult>["socialMediaHandle"]

export function SocialLinks({ handles }: { handles: Handles }) {
  const links = [
    {
      name: "facebook",
      label: "Facebook",
      url: handles?.facebook && `https://facebook.com/${handles.facebook}`,
      icon: <FacebookIcon />,
    },
    {
      name: "dribbble",
      label: "Dribbble",
      url: handles?.dribbble && `https://dribbble.com/${handles.dribbble}`,
      icon: <DribbbleIcon />,
    },
    {
      name: "instagram",
      label: "Instagram",
      url: handles?.instagram && `https://instagram.com/${handles.instagram}`,
      icon: <InstagramIcon />,
    },
    {
      name: "linkedIn",
      label: "LinkedIn",
      url:
        handles?.linkedIn && `https://linkedin.com/company/${handles.linkedIn}`,
      icon: <LinkedInIcon />,
    },
    {
      name: "twitter",
      label: "Twitter",
      url: handles?.twitter && `https://twitter.com/${handles.twitter}`,
      icon: <TwitterIcon />,
    },
  ]

  return (
    <ul className={styles.links}>
      {links.map(
        ({ name, label, url, icon }) =>
          url && (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={styles[name]}
              >
                {icon}
              </a>
            </li>
          )
      )}
    </ul>
  )
}
