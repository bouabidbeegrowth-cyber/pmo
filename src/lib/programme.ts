const SESSION_TYPE_DEFAULTS: Record<string, string> = {
  OUVERTURE: "Ouverture", KEYNOTE: "Keynote", PANEL: "Panel", BREAK: "Pause", NETWORKING: "Networking",
  CLOSING: "Clôture", WORKSHOP: "Atelier", SESSION: "Session", PMO_TALKS: "PMO Talks", MASTERCLASS: "Masterclass",
}

/** Localised session-type labels (UiText `programme.sessionType.*`). */
export function sessionTypeLabelsFrom(ui: (key: string, fallback: string) => string) {
  return Object.fromEntries(
    Object.entries(SESSION_TYPE_DEFAULTS).map(([k, fallback]) => [k, ui(`programme.sessionType.${k}`, fallback)]),
  )
}
