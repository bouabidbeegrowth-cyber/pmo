import { Check } from "lucide-react"
import { renderBoldText } from "@/lib/text-format"

interface AboutContentProps {
  title: string
  /** Sub-heading shown between the lead paragraph and the rest of the text. */
  subtitle?: string
  /** Paragraphs separated by newlines. The first paragraph is the lead (larger, bold). */
  body: string
  /** Check-list items shown under the text. */
  bullets: string[]
  /** Optional extra content under the list (e.g. a CTA button). */
  children?: React.ReactNode
}

/**
 * Text column of the "À propos de PMO Mastery" section (WebsiteSection ABOUT),
 * shared by the home page and /evenement.
 */
export function AboutContent({ title, subtitle, body, bullets, children }: AboutContentProps) {
  const paragraphs = body.split("\n").filter((p) => p.trim().length > 0)
  const [lead, ...rest] = paragraphs

  return (
    <div className="flex flex-col items-start justify-center">
      <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight mb-5 text-balance">{title}</h2>

      {lead && (
        <p className="text-lg sm:text-xl font-semibold text-foreground leading-relaxed mb-5 text-pretty">
          {renderBoldText(lead)}
        </p>
      )}

      {subtitle && (
        <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground mb-4 text-balance">{subtitle}</h3>
      )}

      {rest.length > 0 && (
        <div className="text-muted-foreground text-[15px] sm:text-base">
          {rest.map((paragraph, i) => {
            // A paragraph made only of **bold** text is a small title: the next paragraph sits under it.
            const heading = paragraph.trim().match(/^\*\*([^*]+)\*\*$/)
            return heading ? (
              <h4 key={i} className="font-display text-lg sm:text-xl font-bold text-pmo-text-navy leading-snug mt-6 mb-1.5 first:mt-0">
                {heading[1]}
              </h4>
            ) : (
              <p key={i} className="leading-relaxed mb-4">
                {renderBoldText(paragraph)}
              </p>
            )
          })}
        </div>
      )}

      {bullets.length > 0 && (
        <ul className="mt-2 space-y-3">
          {bullets.map((text, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="hero-btn-gradient shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5">
                <Check className="w-3.5 h-3.5 text-white" />
              </span>
              <span className="text-sm font-medium text-foreground leading-snug">{text}</span>
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}
