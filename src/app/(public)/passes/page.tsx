import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getLocale, getActiveEvent, getUiText, getPassesHeroImage } from "@/lib/site-data"
import { buildPageMetadata } from "@/lib/seo"
import { PageHero } from "@/components/public/page-hero"
import { BreadcrumbStructuredData } from "@/components/public/structured-data"
import { PassCard } from "@/components/public/pass-card"
import { cn } from "@/lib/utils"

export const dynamic = "force-dynamic"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  return buildPageMetadata({
    page: "passes",
    path: "/passes",
    locale,
    defaults: {
      titleFr: "Passes & tarifs",
      titleEn: "Passes & pricing",
      descriptionFr: "Comparez tous les passes PMO Mastery et choisissez la formule adaptée à vos besoins.",
      descriptionEn: "Compare all PMO Mastery passes and choose the formula that fits your needs.",
    },
  })
}

export default async function PassesPage() {
  const locale = await getLocale()
  const event = await getActiveEvent()
  const ui = await getUiText(locale)
  const heroImage = await getPassesHeroImage()

  const t = {
    eyebrow: ui("passes.hero.eyebrow", "Tarifs"),
    title: ui("passes.hero.title", "Passes & tarifs"),
    subtitle: ui("passes.hero.subtitle", "Comparez toutes les formules et choisissez celle qui vous correspond."),
    emptyState: ui("passes.emptyState", "Les pass seront bientôt disponibles."),
    corporateTitle: ui("passes.corporate.title", "Offre corporate sur demande"),
    corporateText: ui(
      "passes.corporate.text",
      "Vous souhaitez inscrire plusieurs collaborateurs ? Nous construisons une offre adaptée à votre organisation.",
    ),
    corporateCta: ui("passes.corporate.cta", "Nous contacter"),
  }

  const labels = {
    priceHt: ui("passes.detail.priceHt", "HT"),
    register: ui("common.cta.register", "S'inscrire"),
    registrationSoon: ui("passes.detail.registrationSoon", "Inscriptions bientôt ouvertes"),
    minQty: ui("passes.detail.minQty", "Quantité minimum"),
    guarantee: ui("passes.detail.guarantee", "Paiement sécurisé"),
    perPerson: ui("passes.detail.perPerson", "/ personne"),
  }

  const breadcrumbs = [{ href: "/", label: ui("common.breadcrumb.home", "Accueil") }, { label: t.title }]
  const passes = event?.passes ?? []

  return (
    <>
      <BreadcrumbStructuredData items={breadcrumbs} />
      <PageHero eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} breadcrumbs={breadcrumbs} backgroundImage={heroImage} />

      <section className="py-16 sm:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {passes.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground">{t.emptyState}</p>
            </div>
          ) : (
            // All active passes in a single row (the featured one is the highlighted middle card).
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch pt-4">
              {passes.map((pass) => (
                <div
                  key={pass.id}
                  id={`pass-${pass.slug}`}
                  className={cn("scroll-mt-32 flex flex-col [&>*]:flex-1", pass.isFeatured && "order-first lg:order-none")}
                >
                  <PassCard pass={pass} locale={locale} labels={labels} />
                </div>
              ))}
            </div>
          )}

          {passes.length > 0 && (
            <div className="mt-12 lg:mt-16 rounded-3xl border border-pmo-violet/15 bg-pmo-violet/5 px-6 py-7 sm:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5 md:gap-10">
              <div className="max-w-2xl">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">{t.corporateTitle}</h2>
                <p className="mt-1.5 text-muted-foreground">{t.corporateText}</p>
              </div>
              <Link
                href="/contact?subject=Offre%20corporate"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-pmo-navy-deep text-pmo-navy-deep hover:bg-pmo-navy-deep hover:text-white px-6 py-3 font-semibold transition-colors"
              >
                {t.corporateCta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
