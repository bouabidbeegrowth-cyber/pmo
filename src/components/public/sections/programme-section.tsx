"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { DaySessions, type ProgrammeDayData } from "@/components/public/programme-session-card"
import { format } from "date-fns"
import { fr, enUS } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface Props {
  days: ProgrammeDayData[]
  locale: "fr" | "en"
  title: string
  subtitle: string
  dayLabel: string
  sessionTypeLabels: Record<string, string>
  moderatorLabel: string
  showCta?: boolean
  ctaLabel?: string
  ctaHref?: string
}

export function ProgrammeSection({ days, locale, title, subtitle, dayLabel, sessionTypeLabels, moderatorLabel, showCta, ctaLabel, ctaHref }: Props) {
  const [activeDay, setActiveDay] = useState(days[0]?.id ?? "")
  const dateLocale = locale === "fr" ? fr : enUS
  const day = days.find((d) => d.id === activeDay)

  if (!day) return null

  return (
    <section id="programme" className="py-20 sm:py-28 bg-background relative overflow-hidden">
      {/* Background: subtle grid + soft brand-color glows */}
      <div className="absolute inset-0 bg-grid-dark opacity-40" />
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-pmo-blue/10 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-pmo-pink/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-pmo-bright-orange/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">{title}</h2>
          <p className="text-muted-foreground text-lg">{subtitle}</p>
        </div>

        {/* Day tabs */}
        <div className="flex justify-center mb-10">
          <div className="grid grid-cols-2 w-full sm:w-auto sm:inline-flex gap-1 bg-muted rounded-2xl p-1 sm:overflow-x-auto max-w-full">
            {days.map((d) => {
              const isActive = d.id === activeDay
              const dayName = locale === "en" ? d.nameEn ?? d.nameFr : d.nameFr
              return (
                <button
                  key={d.id}
                  onClick={() => setActiveDay(d.id)}
                  className={cn(
                    "px-2 sm:px-8 py-3 rounded-xl font-display font-semibold transition-all sm:whitespace-nowrap",
                    isActive
                      ? "hero-btn-gradient text-white shadow-premium"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <div className="text-sm sm:text-base leading-tight">
                    {dayName.split(" - ").map((part, i) => (
                      <span key={i} className="block sm:inline">
                        {i > 0 && <span className="hidden sm:inline"> - </span>}
                        {part}
                      </span>
                    ))}
                  </div>
                  <div className={cn("text-xs mt-0.5", isActive ? "text-white/80" : "text-muted-foreground/70")}>
                    {format(new Date(d.date), "dd MMM", { locale: dateLocale })}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Sessions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={day.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-4"
          >
          <DaySessions
            day={day}
            locale={locale}
            sessionTypeLabels={sessionTypeLabels}
            moderatorLabel={moderatorLabel}
            showCta={showCta}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
          />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
