"use client"

import { cn } from "@/lib/utils"
import type { Locale } from "@/lib/site-data"
import { PassCard, type PassCardData } from "@/components/public/pass-card"

interface Props {
  passes: PassCardData[]
  locale: Locale
  labels: {
    priceHt: string
    viewDetails: string
    register: string
    registrationSoon: string
    minQty: string
    perPerson: string
  }
}

export function PassesHomePreview({ passes, locale, labels }: Props) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 max-w-5xl mx-auto items-stretch pt-4">
      {passes.map((pass) => (
        <div key={pass.id} className={cn("flex flex-col [&>*]:flex-1", pass.isFeatured && "order-first lg:order-none")}>
          <PassCard pass={pass} locale={locale} labels={labels} variant="home" />
        </div>
      ))}
    </div>
  )
}
