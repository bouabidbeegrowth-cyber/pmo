import Link from "next/link"
import { ArrowRight, Shield } from "lucide-react"
import { cn, parseFeatures } from "@/lib/utils"
import { currencyUnit, formatAmount, parsePriceTiers } from "@/lib/pass-display"

export interface PassCardData {
  id: string
  slug?: string
  nameFr: string
  nameEn?: string | null
  image?: string | null
  descriptionFr?: string | null
  descriptionEn?: string | null
  price: number
  currency: string
  featuresFr?: string | null
  featuresEn?: string | null
  paymentUrl?: string | null
  minQuantity: number
  isFeatured: boolean
  eyebrowFr?: string | null
  eyebrowEn?: string | null
  priceUnitFr?: string | null
  priceUnitEn?: string | null
  badgeFr?: string | null
  badgeEn?: string | null
  promoLabelFr?: string | null
  promoLabelEn?: string | null
  promoPrice?: number | null
  priceTiers?: string | null
  compareAtPrice?: number | null
  compareAtLabelFr?: string | null
  compareAtLabelEn?: string | null
  savingsNoteFr?: string | null
  savingsNoteEn?: string | null
}

export interface PassCardLabels {
  priceHt: string
  register: string
  minQty: string
  perPerson: string
  guarantee?: string
}

const loc = (fr: string | null | undefined, en: string | null | undefined, locale: string) =>
  (locale === "en" ? en || fr : fr) || null

/** One pass, styled after the client's flyer. The featured pass is the navy, slightly larger card. */
export function PassCard({
  pass, locale, labels, variant = "page", registrationUrl,
}: {
  pass: PassCardData
  locale: string
  labels: PassCardLabels
  variant?: "page" | "home"
  /** Event-level fallback link, used when the pass has no payment URL. */
  registrationUrl?: string | null
}) {
  const dark = pass.isFeatured
  const name = loc(pass.nameFr, pass.nameEn, locale) ?? pass.nameFr
  const description = loc(pass.descriptionFr, pass.descriptionEn, locale)
  const eyebrow = loc(pass.eyebrowFr, pass.eyebrowEn, locale)
  const unit = loc(pass.priceUnitFr, pass.priceUnitEn, locale)
  const badge = loc(pass.badgeFr, pass.badgeEn, locale)
  const promoLabel = loc(pass.promoLabelFr, pass.promoLabelEn, locale)
  const compareLabel = loc(pass.compareAtLabelFr, pass.compareAtLabelEn, locale)
  const savings = loc(pass.savingsNoteFr, pass.savingsNoteEn, locale)
  const features = parseFeatures(locale === "en" ? pass.featuresEn || pass.featuresFr : pass.featuresFr)
  const tiers = parsePriceTiers(pass.priceTiers)
  const cur = currencyUnit(pass.currency)
  const hasPromo = pass.promoPrice != null
  const mainPrice = hasPromo ? pass.promoPrice! : pass.price

  const muted = dark ? "text-white/60" : "text-muted-foreground"

  // Button target: pass payment link → event registration link → contact form (subject prefilled).
  const externalUrl = pass.paymentUrl || registrationUrl || null
  const contactHref = `/contact?subject=${encodeURIComponent(`Inscription - ${name}`)}`
  const ctaClass = cn(
    "inline-flex items-center justify-center gap-2 w-full rounded-xl px-6 py-3.5 font-semibold transition-all hover:scale-[1.02] shadow-premium",
    dark ? "hero-btn-gradient text-white" : "bg-pmo-navy-deep text-white",
  )
  const cta =
    variant === "home" ? (
      <Link href="/passes" className={ctaClass}>
        {labels.register}
        <ArrowRight className="w-4 h-4" />
      </Link>
    ) : externalUrl ? (
      <a href={externalUrl} target="_blank" rel="noopener noreferrer" className={ctaClass}>
        {labels.register}
        <ArrowRight className="w-4 h-4" />
      </a>
    ) : (
      <Link href={contactHref} className={ctaClass}>
        {labels.register}
        <ArrowRight className="w-4 h-4" />
      </Link>
    )

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-3xl",
        dark
          ? "bg-pmo-navy-gradient text-white border-t-4 border-pmo-bright-orange shadow-premium-lg lg:scale-105 z-10"
          : "bg-card text-foreground border border-border border-t-4 border-t-pmo-blue shadow-premium",
      )}
    >
      {pass.image && (
        <div className="relative aspect-video w-full overflow-hidden rounded-t-[1.4rem] bg-muted">
          <img src={pass.image} alt={name} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="p-6 sm:p-8 flex flex-col flex-1">
        {badge && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-pmo-pink to-pmo-bright-orange text-white text-[11px] font-bold uppercase tracking-wider px-4 py-1.5 shadow-premium z-20">
            {badge}
          </div>
        )}

        {eyebrow && (
          <div className={cn("text-[11px] font-bold uppercase tracking-[0.18em] mb-2", dark ? "text-pmo-bright-orange" : "text-pmo-blue")}>
            {eyebrow}
          </div>
        )}
        <h3 className="font-display text-2xl font-bold leading-tight">{name}</h3>
        {/* Featured pass (Pack Duo): its short line is a subtitle, kept under the title. */}
        {dark && description && <p className={cn("text-sm mt-1.5", muted)}>{description}</p>}

        {/* Price */}
        <div className="mt-5 mb-5">
          {hasPromo ? (
            <div className="rounded-2xl bg-white/10 px-4 py-3">
              {promoLabel && <div className="text-xs font-semibold text-pmo-bright-orange mb-0.5">{promoLabel}</div>}
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-5xl font-extrabold tabular-nums">{formatAmount(mainPrice, locale)}</span>
                <span className="text-sm font-bold">{cur} {labels.priceHt}</span>
              </div>
            </div>
          ) : (
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-5xl font-extrabold tabular-nums">{formatAmount(mainPrice, locale)}</span>
              <span className="text-sm font-bold">{cur} {labels.priceHt}</span>
            </div>
          )}
          {unit && <div className={cn("text-xs mt-1.5", muted)}>{unit}</div>}
          {pass.minQuantity > 1 && (
            <div className={cn("text-xs mt-1", muted)}>{labels.perPerson} · {labels.minQty}: {pass.minQuantity}</div>
          )}
        </div>

        {/* Other passes: description sits under the price block, above the list. */}
        {!dark && description && <p className={cn("text-sm leading-relaxed -mt-2 mb-5", muted)}>{description}</p>}

        {(tiers.length > 0 || pass.compareAtPrice != null) && (
          <div className={cn("mb-5 space-y-2 text-sm pb-5 border-b", dark ? "border-white/15" : "border-border")}>
            {tiers.map((tier, i) => (
              <div key={i} className="flex items-baseline justify-between gap-3">
                <span className={dark ? "text-white/85" : "text-foreground/80"}>{locale === "en" ? tier.labelEn : tier.labelFr}</span>
                <span className="font-bold tabular-nums whitespace-nowrap">{formatAmount(tier.price, locale)} {cur}</span>
              </div>
            ))}
            {pass.compareAtPrice != null && (
              <div className={cn("flex items-baseline justify-between gap-3 text-xs", muted)}>
                <span>{compareLabel}</span>
                <span className="line-through tabular-nums whitespace-nowrap">{formatAmount(pass.compareAtPrice, locale)} {cur}</span>
              </div>
            )}
          </div>
        )}

        {features.length > 0 && (
          <ul className="space-y-3 mb-5 flex-1">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={cn("shrink-0 w-2 h-2 rounded-full mt-2", dark ? "bg-pmo-bright-orange" : "bg-pmo-blue")} />
                <span className={cn("text-sm leading-relaxed", dark ? "text-white/90" : "text-foreground/80")}>{f}</span>
              </li>
            ))}
          </ul>
        )}

        {savings && <p className="text-sm font-bold text-pmo-bright-orange mb-5">{savings}</p>}

        <div className="mt-auto">
          {cta}
          {variant === "page" && pass.paymentUrl && labels.guarantee && (
            <p className={cn("text-xs text-center mt-3 flex items-center justify-center gap-1.5", muted)}>
              <Shield className="w-3 h-3" />
              {labels.guarantee}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
