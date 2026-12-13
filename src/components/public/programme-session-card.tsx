"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Clock3, ArrowUpRight, CalendarDays } from "lucide-react"
import { format } from "date-fns"
import { fr, enUS } from "date-fns/locale"
import { cn } from "@/lib/utils"

export interface SpeakerLite {
  id: string
  firstName: string
  lastName: string
  photo?: string | null
}

export interface ProgrammeSessionData {
  id: string
  startTime: string
  endTime?: string | null
  titleFr: string
  titleEn?: string | null
  sessionType: string
  isHeader?: boolean
  speakers: { speaker: SpeakerLite }[]
  moderator?: SpeakerLite | null
}

export interface ProgrammeDayData {
  id: string
  nameFr: string
  nameEn?: string | null
  date: string
  sessions: ProgrammeSessionData[]
}

interface ListProps {
  day: ProgrammeDayData
  locale: "fr" | "en"
  sessionTypeLabels: Record<string, string>
  moderatorLabel: string
  showCta?: boolean
  ctaLabel?: string
  ctaHref?: string
  /** Stop after this many real (non-header) sessions — used by the home preview. */
  maxSessions?: number
}

/** Breaks, lunches and networking get a lighter card: title + time only. */
const SIMPLE_TYPES = new Set(["BREAK", "NETWORKING"])

const TYPE_STYLES: Record<string, string> = {
  KEYNOTE: "bg-pmo-blue/10 text-pmo-blue border-pmo-blue/20",
  PANEL: "bg-pmo-sky-blue/15 text-pmo-sky-blue border-pmo-sky-blue/25",
  CLOSING: "bg-pmo-navy-deep/10 text-pmo-navy-deep border-pmo-navy-deep/20",
  WORKSHOP: "bg-pmo-pink/10 text-pmo-pink border-pmo-pink/20",
  SESSION: "bg-pmo-text-navy/10 text-pmo-text-navy border-pmo-text-navy/20",
}

function Avatar({ person, className }: { person: SpeakerLite; className: string }) {
  return (
    <div className={cn("rounded-full overflow-hidden bg-muted shrink-0 ring-2 ring-background", className)}>
      {person.photo ? (
        <img src={person.photo} alt="" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs font-semibold hero-btn-gradient text-white">
          {person.firstName.charAt(0)}
          {person.lastName.charAt(0)}
        </div>
      )}
    </div>
  )
}

function SessionCard({
  session, day, index, locale, sessionTypeLabels, moderatorLabel, showCta, ctaLabel, ctaHref,
}: Omit<ListProps, "maxSessions"> & { session: ProgrammeSessionData; index: number }) {
  const dateLocale = locale === "fr" ? fr : enUS
  const title = locale === "en" ? session.titleEn ?? session.titleFr : session.titleFr
  const timeRange = session.endTime ? `${session.startTime} – ${session.endTime}` : session.startTime
  const anim = {
    initial: { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.4, delay: Math.min(index * 0.04, 0.4) },
  }

  if (SIMPLE_TYPES.has(session.sessionType)) {
    return (
      <motion.div
        {...anim}
        className="rounded-xl border border-border bg-muted/40 px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1"
      >
        <h3 className="font-display text-sm sm:text-base font-semibold text-foreground/80">{title}</h3>
        <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-muted-foreground tabular-nums">
          <Clock3 className="w-3.5 h-3.5 text-pmo-violet shrink-0" />
          {timeRange}
        </div>
      </motion.div>
    )
  }

  const speakers = session.speakers.map((s) => s.speaker)
  const people = session.moderator ? [...speakers, session.moderator] : speakers
  const typeLabel = sessionTypeLabels[session.sessionType] ?? session.sessionType
  const typeStyle = TYPE_STYLES[session.sessionType] ?? TYPE_STYLES.SESSION
  const hasPeople = people.length > 0
  const hasBottom = hasPeople || (showCta && ctaHref && ctaLabel)

  return (
    <motion.div
      {...anim}
      className="rounded-2xl border border-border bg-card p-4 sm:p-6 hover:shadow-premium transition-shadow"
    >
      {/* Top row: date badge + type */}
      <div className="flex items-center justify-between gap-2 sm:gap-3 mb-4 min-w-0">
        <span className="inline-flex items-center gap-1.5 rounded-full hero-btn-gradient text-white px-3.5 py-1.5 text-xs font-bold shrink-0">
          <CalendarDays className="w-3.5 h-3.5" />
          {format(new Date(day.date), "d MMMM yyyy", { locale: dateLocale })}
        </span>
        <span className={cn("text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border whitespace-nowrap truncate min-w-0", typeStyle)}>
          {typeLabel}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        {/* Photos — only when the session has people */}
        {hasPeople && (
          <div className="sm:w-36 shrink-0 flex flex-wrap sm:grid sm:grid-cols-2 gap-2 sm:content-start justify-start">
            {people.slice(0, 4).map((p) => (
              <Avatar
                key={p.id}
                person={p}
                className={people.length === 1 ? "w-20 h-20 sm:w-28 sm:h-28 sm:col-span-2" : "w-16 h-16"}
              />
            ))}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg sm:text-2xl font-extrabold leading-snug text-foreground">{title}</h3>
          <div className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted-foreground tabular-nums">
            <Clock3 className="w-4 h-4 text-pmo-violet shrink-0" />
            {timeRange}
          </div>

          {hasBottom && (
            <div className="mt-5 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
              <div className="flex flex-wrap gap-2 min-w-0">
                {speakers.map((p) => (
                  <span key={p.id} className="inline-flex items-center gap-2 rounded-full bg-muted pl-1 pr-3 py-1 text-xs font-semibold">
                    <Avatar person={p} className="w-7 h-7 ring-0" />
                    {p.firstName} {p.lastName}
                  </span>
                ))}
                {session.moderator && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-pmo-violet/10 pl-1 pr-3 py-1 text-xs font-semibold">
                    <Avatar person={session.moderator} className="w-7 h-7 ring-0" />
                    <span>
                      {session.moderator.firstName} {session.moderator.lastName}
                      <span className="ml-1.5 text-[10px] uppercase tracking-wide text-pmo-violet font-bold">
                        {moderatorLabel}
                      </span>
                    </span>
                  </span>
                )}
              </div>
              {showCta && ctaHref && ctaLabel && (
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-pmo-navy-deep text-white text-xs font-bold uppercase tracking-wide px-4 py-2.5 hover:opacity-90 transition-opacity shrink-0"
                >
                  {ctaLabel}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/** One day's sessions: cards, simple break cards and section dividers. */
export function DaySessions({ maxSessions, ...props }: ListProps) {
  const { day, locale } = props
  let shown = 0
  const items: React.ReactNode[] = []
  for (const [i, session] of day.sessions.entries()) {
    if (session.isHeader) {
      // Skip a divider that would end up with nothing under it.
      if (maxSessions != null && shown >= maxSessions) break
      const title = locale === "en" ? session.titleEn ?? session.titleFr : session.titleFr
      items.push(
        <h3
          key={session.id}
          className="hero-gradient-text font-display text-xl sm:text-2xl font-extrabold pt-6 first:pt-0"
        >
          {title}
        </h3>,
      )
      continue
    }
    if (maxSessions != null && shown >= maxSessions) break
    shown++
    items.push(<SessionCard key={session.id} {...props} session={session} index={i} />)
  }
  return <>{items}</>
}
