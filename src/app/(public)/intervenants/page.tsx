import type { Metadata } from "next"
import { Users } from "lucide-react"
import { getLocale, getActiveEvent, getUiText } from "@/lib/site-data"
import { buildPageMetadata } from "@/lib/seo"
import { PageHero } from "@/components/public/page-hero"
import { SpeakersGrid } from "@/components/public/speakers-grid"
import { BreadcrumbStructuredData } from "@/components/public/structured-data"

export const dynamic = "force-dynamic"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  return buildPageMetadata({
    page: "intervenants",
    path: "/intervenants",
    locale,
    defaults: {
      titleFr: "Les voix qui façonnent le PMO",
      titleEn: "The voices shaping the PMO",
      descriptionFr:
        "Des leaders, experts et praticiens qui partagent leurs expériences, confrontent leurs visions et contribuent à façonner l'avenir du PMO.",
      descriptionEn:
        "Leaders, experts and practitioners who share their experience, compare their visions and help shape the future of the PMO.",
    },
  })
}

export default async function IntervenantsPage() {
  const locale = await getLocale()
  const event = await getActiveEvent()
  const ui = await getUiText(locale)

  const t = {
    eyebrow: ui("speakers.hero.eyebrow", "Intervenants"),
    title: ui("speakers.hero.title", "Les voix qui façonnent le PMO"),
    subtitle: ui("speakers.hero.subtitle", "Des leaders, experts et praticiens qui partagent leurs expériences, confrontent leurs visions et contribuent à façonner l'avenir du PMO."),
    intro: ui("speakers.intro", "Des parcours inspirants, des expertises complémentaires : voici nos intervenants 2027."),
    statSpeakers: ui("speakers.stat.speakers", "intervenants"),
    emptyState: ui("speakers.emptyState", "Les intervenants seront bientôt annoncés."),
  }

  const gridLabels = {
    searchPlaceholder: ui("speakers.search.placeholder", "Rechercher un intervenant…"),
    noResults: ui("speakers.noResults", "Aucun intervenant trouvé."),
    viewProfile: ui("common.speaker.viewProfile", "Voir le profil"),
    biography: ui("speakers.modal.biography", "Biographie"),
    speakersHeading: ui("speakers.group.speakers", "Intervenants"),
    trainersHeading: ui("speakers.group.trainers", "Formateurs"),
    trainersNote: ui("speakers.group.trainersNote", "Ils animent les masterclasses du Jour 1."),
  }

  const speakers = event?.speakers ?? []
  const breadcrumbs = [{ href: "/", label: ui("common.breadcrumb.home", "Accueil") }, { label: ui("nav.speakers", "Intervenants") }]

  return (
    <>
      <BreadcrumbStructuredData items={breadcrumbs} />
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        subtitle={t.subtitle}
        breadcrumbs={breadcrumbs}
      />

      {/* Stats bar */}
      <section className="py-6 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-pmo-violet" />
            <span className="font-medium">{event?.statSpeakers ?? speakers.length} {t.statSpeakers}</span>
          </div>
        </div>
      </section>

      {speakers.length > 0 ? (
        <SpeakersGrid speakers={speakers} locale={locale} labels={gridLabels} intro={t.intro} />
      ) : (
        <div className="py-24 text-center">
          <p className="text-muted-foreground">{t.emptyState}</p>
        </div>
      )}
    </>
  )
}
