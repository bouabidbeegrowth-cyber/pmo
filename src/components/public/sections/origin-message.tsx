import { renderBoldText } from "@/lib/text-format"

interface OriginMessageProps {
  title: string
  /** Paragraph 1 — emphasised (large, bold, navy). */
  quote: string
  /** Body text — paragraphs separated by a newline. */
  body: string
  /** Optional navy closing band — hidden when empty. */
  closing?: string
  photo: string | null
  /** Handwritten signature image (optional). */
  signature: string | null
  caption: string
  /** Small muted lines under the caption (e.g. jury role, certifications). */
  credentials?: string[]
}

/**
 * Home page "À l'origine de PMO MASTERY" section (WebsiteSection CHAIRMAN_MESSAGE):
 * founder photo on the left; emphasised paragraph, body text, then signature, caption
 * and credentials on the right.
 */
export function OriginMessage({ title, quote, body, closing, photo, signature, caption, credentials = [] }: OriginMessageProps) {
  return (
    <section className="py-16 sm:py-24 bg-pmo-light-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-pmo-pink mb-8 sm:mb-12 text-balance">
            {title}
          </h2>
        )}

        <div className={photo ? "grid lg:grid-cols-[minmax(0,360px)_1fr] gap-8 lg:gap-14 items-center" : ""}>
          {photo && (
            // Native size is 457x553 - displayed smaller (max 360px wide), never upscaled.
            <img
              src={photo}
              alt={caption}
              width={457}
              height={553}
              className="w-full max-w-[360px] h-auto mx-auto lg:mx-0 shadow-premium-lg"
            />
          )}

          <div>
            {quote && (
              <blockquote className="font-display text-xl sm:text-2xl lg:text-[1.7rem] font-bold text-pmo-navy leading-snug text-pretty">
                {quote}
              </blockquote>
            )}

            <div className="mt-6 text-foreground/80 text-[15px] sm:text-base leading-[1.8] text-pretty">
              {body
                .split("\n")
                .filter((p) => p.trim().length > 0)
                .map((paragraph, i) => (
                  <p key={i} className="mb-4 last:mb-0">
                    {renderBoldText(paragraph)}
                  </p>
                ))}
            </div>

            <div className="mt-8 flex flex-col items-start gap-1.5">
              {signature && (
                <img src={signature} alt="" className="h-auto w-44 sm:w-52 max-w-full mb-1" />
              )}
              <p className="text-sm sm:text-base font-semibold text-foreground">{caption}</p>
              {credentials.map((line, i) => (
                <p key={i} className="text-xs sm:text-sm text-muted-foreground">
                  {line}
                </p>
              ))}
            </div>
          </div>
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
