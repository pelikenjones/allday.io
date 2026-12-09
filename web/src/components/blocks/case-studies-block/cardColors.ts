import type { CSSProperties } from "react"
import { contrast } from "@/lib/color"

const black = "#02161e"
const white = "#fefefe"

// A case study's brand colour and the text colour that reads on it, as the
// custom properties the card styles use.
export function cardColors(color: string | null) {
  const brand = color ?? black
  return {
    "--card": brand,
    "--card-text": contrast(brand, white) > 2 ? "var(--white)" : "var(--black)",
  } as CSSProperties
}
