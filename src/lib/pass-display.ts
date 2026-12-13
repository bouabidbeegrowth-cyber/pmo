/** Extra, optional display fields of a Pass (all nullable; only shown when filled). */
export const PASS_TEXT_FIELDS = [
  "eyebrowFr", "eyebrowEn", "priceUnitFr", "priceUnitEn", "badgeFr", "badgeEn",
  "promoLabelFr", "promoLabelEn", "compareAtLabelFr", "compareAtLabelEn",
  "savingsNoteFr", "savingsNoteEn", "priceTiers",
] as const
export const PASS_NUMBER_FIELDS = ["promoPrice", "compareAtPrice"] as const

/** Admin payload → Prisma data for the extra pass fields. In `partial` mode only keys present in the body are returned. */
export function passExtras(body: Record<string, unknown>, partial = false) {
  const out: Record<string, string | number | null> = {}
  for (const k of PASS_TEXT_FIELDS) {
    if (partial && !(k in body)) continue
    const v = body[k]
    out[k] = typeof v === "string" && v.trim() ? v.trim() : null
  }
  for (const k of PASS_NUMBER_FIELDS) {
    if (partial && !(k in body)) continue
    const v = body[k]
    const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v) : NaN
    out[k] = Number.isFinite(n) && n >= 0 ? n : null
  }
  return out
}

export interface PriceTier {
  labelFr: string
  labelEn: string
  price: number
}

/**
 * priceTiers is plain text, one tier per line: `Libellé FR|Label EN|1150`
 * (the English label is optional: `Early bird|1150` works too).
 */
export function parsePriceTiers(text: string | null | undefined): PriceTier[] {
  if (!text) return []
  const tiers: PriceTier[] = []
  for (const line of text.split("\n")) {
    const parts = line.split("|").map((p) => p.trim())
    if (parts.length < 2 || !parts[0]) continue
    const price = Number(parts[parts.length - 1].replace(/\s/g, "").replace(",", "."))
    if (!Number.isFinite(price)) continue
    tiers.push({ labelFr: parts[0], labelEn: parts.length >= 3 && parts[1] ? parts[1] : parts[0], price })
  }
  return tiers
}

/** "1 100" — number only, spaces as thousands separators. */
export function formatAmount(amount: number, locale: string) {
  const s = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(amount)
  // French style keeps a (non-breaking) space even for 4-digit numbers: "1 100".
  return locale === "fr" ? s.replace(/,/g, "\u00a0") : s
}

/** Currency shown after the amount ("DT" for the Tunisian dinar). */
export function currencyUnit(currency: string) {
  return currency === "TND" ? "DT" : currency
}
