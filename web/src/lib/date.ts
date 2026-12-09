const suffixes = { one: "st", two: "nd", few: "rd", other: "th" } as const
const ordinals = new Intl.PluralRules("en-US", { type: "ordinal" })

// "December 9th, 2026"
export function formatLongDate(date: Date) {
  const month = date.toLocaleString("en-US", { month: "long", timeZone: "UTC" })
  const day = date.getUTCDate()
  const suffix = suffixes[ordinals.select(day) as keyof typeof suffixes]
  return `${month} ${day}${suffix}, ${date.getUTCFullYear()}`
}
