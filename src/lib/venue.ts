type VenueParts = {
  venue?: string | null
  address?: string | null
  city?: string | null
  country?: string | null
}

const norm = (s: string) => s.trim().toLowerCase()

/**
 * Builds the address lines shown for a venue without repeating identical parts
 * (e.g. venue "Tunis", address "Tunis", city "Tunis" → no "Tunis, Tunis, Tunisie").
 * - `street`: the address, unless it only repeats the venue name or the city.
 * - `locality`: "city, country", skipping empties and anything already shown.
 */
export function venueAddressLines(e: VenueParts) {
  const venue = e.venue?.trim() || ""
  const city = e.city?.trim() || ""
  const country = e.country?.trim() || ""
  const rawAddress = e.address?.trim() || ""

  const street =
    rawAddress && norm(rawAddress) !== norm(venue) && norm(rawAddress) !== norm(city) ? rawAddress : ""

  const seen = new Set([venue, street].filter(Boolean).map(norm))
  const localityParts: string[] = []
  for (const part of [city, country]) {
    if (!part || seen.has(norm(part))) continue
    seen.add(norm(part))
    localityParts.push(part)
  }
  return { street, locality: localityParts.join(", ") }
}

/** Single-line version used in compact cards. */
export function venueAddressLine(e: VenueParts) {
  const { street, locality } = venueAddressLines(e)
  return [street, locality].filter(Boolean).join(", ")
}
