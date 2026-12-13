import { renderBoldText } from "@/lib/text-format"

interface OriginMessageProps {
  title: string
  quote: string
  /** Body text — paragraphs separated by a blank line. */
  body: string
  closing: string
  photo: string | null
  /** Handwritten signature image (optional — caption is shown alone without it). */
  signature: string | null
  caption: string
}

/**
 * Home page "À l'origine de PMO MASTERY" section (WebsiteSection CHAIRMAN_MESSAGE):
 * founder photo + large quote + signature, body text, and a highlighted closing band.
 */
export function OriginMessage({ title, quote, body, closing, photo, signature, caption }: OriginMessageProps) {
  return (
    <section className="py-16 sm:py-24 bg-pmo-light-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-pmo-pink mb-8 sm:mb-12 text-balance">
            {title}
          </h2>
        )}

        <div className={photo ? "grid lg:grid-cols-[2fr_3fr] gap-8 lg:gap-14 items-center" : ""}>
          {photo && (
            // Native size is 457×553 — the width is capped so it is never upscaled.
            <img
              src={photo}
              alt={caption}
              width={457}
              height={553}
              className="w-full max-w-[457px] h-auto mx-auto lg:mx-0 shadow-premium-lg"
            />
          )}

          <div>
            {quote && (
              <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-bold text-pmo-navy leading-snug text-pretty">
                {quote}
              </blockquote>
            )}
            <div className="mt-6 flex flex-col items-start gap-2">
              {signature && <img src={signature} alt="" className="h-auto w-44 sm:w-52 max-w-full" />}
              <p className="text-sm text-muted-foreground">{caption}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 text-foreground/80 text-[15px] sm:text-base leading-[1.8] text-pretty">
          {body
            .split("\n")
            .filter((p) => p.trim().length > 0)
            .map((paragraph, i) => (
              <p key={i} className="mb-4 last:mb-0">
                {renderBoldText(paragraph)}
              </p>
            ))}
        </div>

        {closing && (
          <p className="mt-8 sm:mt-10 rounded-2xl bg-pmo-navy border-l-4 border-pmo-pink px-6 sm:px-8 py-6 sm:py-7 text-white font-bold italic text-base sm:text-lg leading-relaxed text-pretty">
            {closing}
          </p>
        )}
      </div>
    </section>
  )
}
