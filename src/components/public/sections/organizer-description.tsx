import { renderBoldText } from "@/lib/text-format"

/**
 * Organizer description with a light markup convention:
 * - blank-line / newline separated text → paragraphs
 * - consecutive lines starting with "- " → a styled list (diamond icon + text)
 * - **bold** inside any line → bold (e.g. the label of a list item)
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
          <ul key={i} className="mb-5 space-y-3">
            {b.items.map((item, j) => (
              <li key={j} className="flex items-start gap-3 rounded-2xl border border-border bg-card px-4 py-3">
                <span
                  aria-hidden
                  className="mt-1.5 h-3 w-3 shrink-0 rotate-45 rounded-[3px] bg-gradient-to-br from-pmo-violet to-pmo-pink"
                />
                <span className="leading-relaxed text-base">{renderBoldText(item)}</span>
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  )
}
