"use client"

import { Clock3 } from "lucide-react"
import { format } from "date-fns"
import { fr, enUS } from "date-fns/locale"
import type { Locale } from "@/lib/site-data"
import { DaySessions, type ProgrammeDayData } from "@/components/public/programme-session-card"

interface Props {
  days: ProgrammeDayData[]
  locale: Locale
  sessionTypeLabels: Record<string, string>
  moderatorLabel: string
  showCta?: boolean
  ctaLabel?: string
  ctaHref?: string
}

/** Home page teaser: the first day, first few sessions, same cards as /programme. */
export function ProgrammeHomePreview({ days, locale, sessionTypeLabels, moderatorLabel, showCta, ctaLabel, ctaHref }: Props) {
  const dateLocale = locale === "fr" ? fr : enUS
  const day = days[0]
  if (!day) return null

  return (
    <div className="max-w-4xl mx-auto">
      {/* Day header */}
      <div className="rounded-2xl bg-pmo-navy-deep text-white px-6 py-4 flex items-center justify-between mb-4">
        <div>
          <div className="font-display font-semibold text-lg">
            {locale === "en" ? day.nameEn ?? day.nameFr : day.nameFr}
          </div>
          <div className="text-xs text-white/60">
            {format(new Date(day.date), "EEEE dd MMMM yyyy", { locale: dateLocale })}
          </div>
        </div>
        <Clock3 className="w-5 h-5 text-pmo-sky-blue" />
      </div>

      <div className="space-y-4">
        <DaySessions
          day={day}
          locale={locale}
          sessionTypeLabels={sessionTypeLabels}
          moderatorLabel={moderatorLabel}
          showCta={showCta}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          maxSessions={4}
        />
      </div>
    </div>
  )
}
