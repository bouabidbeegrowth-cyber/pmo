import type { Metadata } from "next"
import Link from "next/link"
import {
  Globe,
  Linkedin,
  Facebook,
  Instagram,
  Award,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { getLocale, getActiveEvent, getUiText, pick } from "@/lib/site-data"
import { buildPageMetadata } from "@/lib/seo"
import { PageHero } from "@/components/public/page-hero"
import { OrganizerDescription } from "@/components/public/sections/organizer-description"
import { cn } from "@/lib/utils"
import { BreadcrumbStructuredData } from "@/components/public/structured-data"

export const dynamic = "force-dynamic"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  return buildPageMetadata({
    page: "organisateurs",
    path: "/organisateurs",
    locale,
    defaults: {
      titleFr: "Organisateurs",
      titleEn: "Organizers",
      descriptionFr:
        "L'équipe derrière PMO Mastery, engagée pour l'excellence du PMO en Tunisie et dans la région MENA.",
      descriptionEn: "The team behind PMO Mastery, committed to PMO excellence in Tunisia and the MENA region.",
    },
  })
}

export default async function OrganisateursPage() {
  const locale = await getLocale()
  const event = await getActiveEvent()
  const ui = await getUiText(locale)

  const t = {
    eyebrow: ui("organizers.hero.eyebrow", "L'équipe"),
    title: ui("organizers.hero.title", "Organisateurs"),
    subtitle: ui("organizers.hero.subtitle", "L'équipe derrière PMO Mastery, engagée pour l'excellence du PMO en Tunisie et dans la région MENA."),
    founderTitle: ui("organizers.founderLabel", "Fondatrice"),
    credentials: ui("organizers.credentials", "Certifications"),
    website: ui("organizers.website", "Site web"),
    emptyState: ui("organizers.emptyState", "Les organisateurs seront bientôt présentés."),
    ctaText: ui("organizers.ctaText", "Découvrez aussi nos partenaires qui soutiennent l'événement."),
    ctaButton: ui("organizers.ctaButton", "Voir les partenaires"),
  }

  const organizers = event?.organizers ?? []
  const breadcrumbs = [{ href: "/", label: ui("common.breadcrumb.home", "Accueil") }, { label: t.title }]

  return (
    <>
      <BreadcrumbStructuredData items={breadcrumbs} />
      <PageHero
        eyebrow={t.eyebrow}
        title={t.title}
        subtitle={t.subtitle}
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {organizers.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">{t.emptyState}</p>
            </div>
          ) : (
            <div className="space-y-12">
              {organizers.map((org) => {
                const desc = pick(org.descriptionFr, org.descriptionEn, locale) ?? ""
                return (
                  <div key={org.id} className="rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-premium">
                    {/* Organization: logo left, name + description right */}
                    <div className="grid md:grid-cols-[230px_1fr] gap-8 md:gap-12 items-start">
                      {org.logo && (
                        <div className="w-44 h-44 md:w-full md:h-auto md:aspect-square rounded-2xl bg-background border border-border p-5 flex items-center justify-center mx-auto md:mx-0 max-w-[230px]">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={org.logo} alt={org.name} className="max-w-full max-h-full object-contain" />
                        </div>
                      )}

                      <div className={cn("min-w-0", !org.logo && "md:col-span-2")}>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-5">{org.name}</h2>
                        {desc && <OrganizerDescription text={desc} />}

                        {/* Social links */}
                        <div className="flex flex-wrap items-center gap-3 mt-6">
                          {org.websiteUrl && (
                            <a href={org.websiteUrl} target="_blank" rel="noopener noreferrer"
                               className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary/30 hover:bg-primary/5 transition-colors">
                              <Globe className="w-4 h-4 text-pmo-violet" />
                              {t.website}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {org.linkedinUrl && (
                            <a href={org.linkedinUrl} target="_blank" rel="noopener noreferrer"
                               className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center hover:border-primary/30 hover:bg-primary/5 transition-colors">
                              <Linkedin className="w-4 h-4 text-pmo-violet" />
                            </a>
                          )}
                          {org.facebookUrl && (
                            <a href={org.facebookUrl} target="_blank" rel="noopener noreferrer"
                               className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center hover:border-primary/30 hover:bg-primary/5 transition-colors">
                              <Facebook className="w-4 h-4 text-pmo-violet" />
                            </a>
                          )}
                          {org.instagramUrl && (
                            <a href={org.instagramUrl} target="_blank" rel="noopener noreferrer"
                               className="w-10 h-10 rounded-xl border border-border bg-card flex items-center justify-center hover:border-primary/30 hover:bg-primary/5 transition-colors">
                              <Instagram className="w-4 h-4 text-pmo-violet" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Founder: photo left, name / title / credentials right */}
                    {org.founderName && (
                      <>
                        <hr className="my-8 sm:my-10 border-border" />
                        <div className="grid md:grid-cols-[230px_1fr] gap-8 md:gap-12 items-center">
                          <div className="w-44 h-44 md:w-full md:h-auto md:aspect-square max-w-[230px] rounded-2xl overflow-hidden bg-muted shadow-premium mx-auto md:mx-0">
                            {org.founderPhoto ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={org.founderPhoto} alt={org.founderName} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-pmo-violet-gradient text-white font-display text-4xl font-bold">
                                {org.founderName.charAt(0)}
                              </div>
                            )}
                          </div>
                          <div className="text-center md:text-left">
                            <div className="inline-flex items-center gap-2 mb-3">
                              <Sparkles className="w-4 h-4 text-pmo-pink" />
                              <span className="text-xs uppercase tracking-widest text-pmo-pink font-semibold">{t.founderTitle}</span>
                            </div>
                            <h3 className="font-display text-2xl font-bold">{org.founderName}</h3>
                            {org.founderTitle && <p className="text-muted-foreground mt-1">{org.founderTitle}</p>}
                            {org.founderCredentials && (
                              <div className="mt-4">
                                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-2 flex items-center gap-1.5 justify-center md:justify-start">
                                  <Award className="w-3 h-3" />
                                  {t.credentials}
                                </p>
                                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                  {org.founderCredentials.split(",").map((c) => c.trim()).filter(Boolean).map((c) => (
                                    <span key={c} className="rounded-full bg-pmo-violet/10 text-pmo-violet px-3 py-1 text-sm font-semibold">
                                      {c}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* CTA to partners */}
          <div className="mt-16 pt-12 border-t border-border text-center">
            <p className="text-muted-foreground mb-4">{t.ctaText}</p>
            <Link href="/partenaires" className="inline-flex items-center gap-2 rounded-xl bg-pmo-violet-gradient text-white px-6 py-3 font-semibold shadow-premium hover:scale-[1.02] transition-transform">
              {t.ctaButton}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
