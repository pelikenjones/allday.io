const white = "#fefefe"

function channels(hex: string) {
  const value = hex.replace("#", "")
  const full =
    value.length === 3
      ? [...value].map((digit) => digit + digit).join("")
      : value
  return [0, 2, 4].map((start) => parseInt(full.slice(start, start + 2), 16))
}

// Relative luminance and contrast as polished computed them, rounding included,
// so colours near the threshold land on the same side as on the old site.
function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((channel) => {
    const value = channel / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return Number((0.2126 * r + 0.7152 * g + 0.0722 * b).toFixed(3))
}

function contrast(a: string, b: string) {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2))
}

// Whether white text is legible on the colour; otherwise black is used.
export function takesWhiteText(color: string) {
  return contrast(color, white) > 2
}

// Custom properties for a case study's brand theme, see [data-brand] in tokens.css.
export function brandTheme(brand: string) {
  const light = takesWhiteText(brand)
  return {
    "--brand": brand,
    "--brand-text": light ? "var(--white)" : "var(--black)",
    "--brand-link": light ? brand : "var(--black)",
  }
}
