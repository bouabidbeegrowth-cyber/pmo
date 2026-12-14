import { Compass, GraduationCap, Target, Users, type LucideIcon } from "lucide-react"
import { renderBoldText } from "@/lib/text-format"

/** Icon for a card, picked from keywords in its label (FR + EN); Target by default. */
function iconFor(label: string): LucideIcon {
  const l = label.toLowerCase()
  if (/conseil|consult|advis/.test(l)) return Compass
  if (/formation|training|learn/.test(l)) return GraduationCap
  if (/coach|accompagn/.test(l)) return Users
  return Target
}

/** "**Label** : text" → { label, body }; a line without a bold label keeps everything as body. */
function splitItem(item: string): { label: string | null; body: string } {
  const m = item.match(/^\*\*(.+?)\*\*\s*:?\s*([\s\S]*)$/)
  return m ? { label: m[1].trim(), body: m[2].trim() } : { label: null, body: item }
}

/**
 * Organizer description with a light markup convention:
 * - blank-line / newline separated text → paragraphs
 * - consecutive lines starting with "- " → a row of cards (icon + bold label as title + text)
 * - **bold** inside any line → bold
 */
export function OrganizerDescription({ text }: { text: string }) {
  const lines = text.split("\n").map((l) => l.trim()).filter(Boolean)
  const blocks: ({ type: "p"; text: string } | { type: "list"; items: string[] })[] = []
  for (const line of lines) {
    if (line.startsWith("- ")) {
      const item = line.slice(2).trim()
      const last = blocks[blocks.length - 1]
      if (last?.type === "list") last.items.push(item)
      else blocks.push({ type: "list", items: [item] })
    } else {
      blocks.push({ type: "p", text: line })
    }
  }

  return (
    <div className="text-muted-foreground">
      {blocks.map((b, i) =>
        b.type === "p" ? (
          <p key={i} className="leading-relaxed mb-4 text-base sm:text-lg">{renderBoldText(b.text)}</p>
        ) : (
          <ul key={i} className="mb-5 mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
            {b.items.map((item, j) => {
              const { label, body } = splitItem(item)
              const Icon = iconFor(label ?? "")
              return (
                <li
                  key={j}
                  className="flex h-full flex-col rounded-2xl border border-border border-t-4 border-t-pmo-violet bg-background p-5 shadow-premium"
                >
                  <span
                    aria-hidden
                    className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pmo-violet to-pmo-pink text-white shadow-premium"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  {label && <h3 className="font-display text-lg font-bold leading-snug text-pmo-text-navy mb-2">{label}</h3>}
                  <p className="text-[15px] leading-relaxed">{renderBoldText(body)}</p>
                </li>
              )
            })}
          </ul>
        ),
      )}
    </div>
  )
}
