import { BenefitIcon } from "@/components/public/benefit-icon"

interface FormatSectionProps {
  eyebrow: string
  heading: string
  text: string
  image: string | null
  items: { icon: string | null; title: string }[]
}

/**
 * Home page "Un format pensé pour les décideurs" section (WebsiteSection FORMAT):
 * image on the left, eyebrow + heading + text + icon items on the right.
 */
export function FormatSection({ eyebrow, heading, text, image, items }: FormatSectionProps) {
  return (
    <section className="py-20 sm:py-28 bg-pmo-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={image ? "grid lg:grid-cols-[45fr_55fr] gap-10 lg:gap-14 items-center" : ""}>
          {image && (
            <div className="relative rounded-3xl overflow-hidden shadow-premium-lg aspect-[4/3]">
              <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          )}

          <div>
            {eyebrow && (
              <p className="text-[#e5005a] font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] mb-5">
                {eyebrow}
              </p>
            )}
            {heading && (
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.15] mb-5 text-white text-balance">
                {heading}
              </h2>
            )}
            {text && <p className="text-white/70 text-[15px] sm:text-base leading-[1.7] mb-8 text-pretty">{text}</p>}

            {items.length > 0 && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {items.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <span className="hero-btn-gradient shrink-0 w-9 h-9 rounded-full flex items-center justify-center">
                      <BenefitIcon name={item.icon} className="w-4 h-4 text-white" />
                    </span>
                    <span className="text-sm font-semibold text-white leading-snug">{item.title}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
