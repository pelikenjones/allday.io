import type { CSSProperties } from "react"
import { takesWhiteText } from "@/lib/color"

const black = "#02161e"

// A case study's brand colour and the text colour that reads on it, as the
// custom properties the card styles use.
export function cardColors(color: string | null) {
  const brand = color ?? black
  return {
    "--card": brand,
    "--card-text": takesWhiteText(brand) ? "var(--white)" : "var(--black)",
  } as CSSProperties
}
