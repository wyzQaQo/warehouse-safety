import Link from "next/link";
import { companyInfo } from "@/data/navigation";
import { InlineLinkText } from "@/components/ui/InlineLinkText";
import { getLinkSpecs } from "@/data/internalLinks";
import {
  products,
  getLocalizedCategories,
  getLocalizedProduct,
  getLocalizedSegments,
} from "@/data/products";
import { localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";

interface HomeViewProps {
  locale: Locale;
}

export default function HomeView({ locale }: HomeViewProps) {
  const dict = TRANSLATIONS[locale];
  const h = dict.home;
  const il = getLinkSpecs(locale).home;
  const categories = getLocalizedCategories(locale);
  const segments = getLocalizedSegments(locale);
  const localizedProducts = products.map((p) => getLocalizedProduct(p, locale));

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[88dvh] flex items-center overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-15 z-0" aria-hidden="true" />
        <div className="corner-accent top-left z-10" aria-hidden="true" />
        <div className="corner-accent top-right z-10" aria-hidden="true" />
        <div className="corner-accent bottom-left z-10" aria-hidden="true" />
        <div className="corner-accent bottom-right z-10" aria-hidden="true" />

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-28 pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="section-label mb-5">{h.heroBadge}</div>
              <h1 className="text-[clamp(2.25rem,5.2vw,4.5rem)] leading-[0.95] tracking-[-0.04em] font-black mb-5 uppercase">
                <span className="block">{h.heroLine1}</span>
                <span className="block text-[#B45309]">{h.heroHighlight}</span>
                <span className="block">{h.heroLine3}</span>
              </h1>

              {/* Four Pillars */}
              <div className="flex flex-wrap gap-2.5 mb-6">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={localizedPath(locale, `/products?category=${cat.slug}`)}
                    className={`flex items-center gap-2 px-3 py-1.5 border transition-colors ${
                      cat.isBlueOcean
                        ? "bg-[#1C1F24] border-[#1C1F24] text-white hover:border-[#F5A800]"
                        : "bg-white border-[#D6DAE0] text-[#4A515B] hover:border-[#F5A800]"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#F5A800] font-bold">{cat.icon}</span>
                    <span className="font-mono text-[10px] tracking-[0.08em] uppercase">
                      {cat.name}
                    </span>
                  </Link>
                ))}
              </div>

              <p className="font-mono text-sm text-[#4A515B] leading-relaxed max-w-[540px] mb-8">
                <InlineLinkText text={h.heroDesc} links={il.heroDesc} />
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href={localizedPath(locale, "/contact")} className="btn-industrial btn-primary">
                  {h.heroCtaPrimary} <span aria-hidden="true">&rarr;</span>
                </Link>
                <a href="#products" className="btn-industrial">
                  {h.heroCtaSecondary}
                </a>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="relative">
              <div className="relative w-full aspect-[4/3] border border-[#D6DAE0] overflow-hidden bg-white shadow-sm">
                <img
                  src="/images/warehouse-protection/amr-polymer-corridor-barrier.webp"
                  alt={h.heroImageAlt}
                  className="w-full h-full object-cover object-center"
                  fetchPriority="high"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0F1115]/95 via-[#0F1115]/75 to-transparent p-5">
                  <div className="flex flex-wrap justify-between items-end gap-4">
                    <div>
                      <div className="font-mono text-[9px] tracking-[0.2em] text-[#C2C9D1]">
                        {h.heroStatusLabel}
                      </div>
                      <div className="font-mono text-xs text-[#4AF626] flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 bg-[#22A45D] rounded-full inline-block" />
                        {h.heroStatusValue}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-[9px] tracking-[0.2em] text-[#C2C9D1]">
                        {h.heroZoneLabel}
                      </div>
                      <div className="font-mono text-xs text-[#F5A800] font-bold mt-1">
                        {h.heroZoneValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== STATS BAR ==================== */}
      <section className="relative border-y border-[#D6DAE0] bg-[#E9ECEF]">
        <div className="max-w-[1400px] mx-auto px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {dict.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-black text-[#1C1F24] leading-none mb-2">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] tracking-[0.16em] text-[#4A515B] uppercase">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== BLUE OCEAN HIGHLIGHT: AMR/AGV POLYMER ==================== */}
      <section className="cv-auto bg-[#1C1F24] text-white border-b border-[#3A3A3A] py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-block font-mono text-[10px] tracking-[0.2em] text-[#1C1F24] bg-[#F5A800] px-3 py-1 font-bold mb-4">
                {h.blueOceanBadge}
              </div>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.85rem)] font-black leading-[1.02] tracking-[-0.03em] text-white mb-4">
                {h.blueOceanTitle}
              </h2>
              <p className="font-mono text-xs sm:text-sm text-[#C2C9D1] leading-relaxed mb-6 max-w-[64ch]">
                <InlineLinkText
                  text={h.blueOceanDesc}
                  links={il.blueOceanDesc}
                  linkClassName="text-[#F5A800] underline decoration-[#F5A800]/60 underline-offset-2 hover:text-white"
                />
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={localizedPath(locale, "/products?category=amr-agv-corridor")}
                  className="btn-industrial btn-primary"
                >
                  {h.blueOceanCta} <span aria-hidden="true">&rarr;</span>
                </Link>
                <a
                  href={companyInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#4E5764] px-5 py-3 font-mono text-xs font-bold tracking-[0.12em] text-white hover:border-[#F5A800] hover:text-[#F5A800] transition-colors"
                >
                  WhatsApp {companyInfo.whatsapp}
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {localizedProducts
                .filter((p) => p.categorySlug === "amr-agv-corridor")
                .slice(0, 2)
                .map((item) => (
                  <Link
                    key={item.id}
                    href={localizedPath(locale, `/products/${item.id}`)}
                    className="group border border-[#3A404A] bg-[#252A31] hover:border-[#F5A800] transition-colors overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] w-full bg-white overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3.5 flex-1 flex flex-col">
                      <div className="font-mono text-[10px] text-[#F5A800] mb-1">
                        {item.features[0]?.value}
                      </div>
                      <h3 className="text-xs font-bold text-white leading-snug group-hover:text-[#F5A800] transition-colors">
                        {item.name}
                      </h3>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FOUR PRODUCT LINES ==================== */}
      <section id="products" className="cv-auto relative py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-3">{h.linesBadge}</div>
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] mb-4 uppercase">
            {h.linesTitle1}
            <br />
            <span className="text-[#B45309]">{h.linesTitle2}</span>
          </h2>
          <p className="font-mono text-sm text-[#4A515B] max-w-[660px] mb-14">
            <InlineLinkText text={h.linesDesc} links={il.linesDesc} />
          </p>

          {categories.map((cat) => {
            const catProducts = localizedProducts.filter((p) => p.categorySlug === cat.slug);
            return (
              <div key={cat.slug} className="mb-16 last:mb-0">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 border-2 flex items-center justify-center shrink-0 ${
                        cat.isBlueOcean
                          ? "border-[#1C1F24] bg-[#1C1F24] text-[#F5A800]"
                          : "border-[#F5A800] bg-white text-[#B45309]"
                      }`}
                    >
                      <span className="font-mono font-black text-sm">{cat.icon}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-black tracking-[-0.02em] uppercase">{cat.name}</h3>
                      <p className="font-mono text-[11px] text-[#5C6470] max-w-[70ch] mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={localizedPath(locale, `/products?category=${cat.slug}`)}
                    className="font-mono text-xs font-bold tracking-[0.14em] text-[#B45309] hover:text-[#1C1F24] transition-colors"
                  >
                    {h.viewAllLine} ({cat.count}) &rarr;
                  </Link>
                </div>

                {/* Key Specs Strip */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {cat.keySpecs.map((spec) => (
                    <span
                      key={spec}
                      className="font-mono text-[10px] tracking-[0.12em] text-[#B45309] border border-[#F5A800]/60 bg-[#F5A800]/10 px-3 py-1"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                {/* Container-Query Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {catProducts.slice(0, 3).map((p) => (
                    <div key={p.id} className="cq-card">
                      <Link
                        href={localizedPath(locale, `/products/${p.id}`)}
                        className="card-industrial group block h-full relative overflow-hidden"
                      >
                        <div className="cq-card-layout h-full">
                          <div className="relative w-full aspect-[4/3] @[28rem]:w-44 @[28rem]:aspect-square shrink-0 overflow-hidden bg-[#F4F5F7] border border-[#D6DAE0]">
                            <img
                              src={p.image}
                              alt={p.imageAlt}
                              loading="lazy"
                              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="flex-1 flex flex-col justify-between min-w-0">
                            <div>
                              <div className="flex flex-wrap gap-1.5 mb-2.5">
                                {p.features.slice(0, 3).map((f) => (
                                  <span
                                    key={f.label}
                                    className="font-mono text-[9px] tracking-[0.08em] text-[#4A515B] bg-[#E9ECEF] px-2 py-0.5 border border-[#D6DAE0]"
                                  >
                                    {f.value}
                                  </span>
                                ))}
                              </div>
                              <h4 className="font-black text-base tracking-[-0.02em] mb-1.5 group-hover:text-[#B45309] transition-colors">
                                {p.name}
                              </h4>
                              <p className="font-mono text-[11px] text-[#4A515B] leading-relaxed line-clamp-3">
                                {p.tagline}
                              </p>
                            </div>
                            <div className="mt-4 pt-3 border-t border-[#E9ECEF] flex items-center justify-between font-mono text-[10px] font-bold tracking-[0.14em] text-[#B45309]">
                              <span>{h.viewProduct}</span>
                              <span aria-hidden="true">&rarr;</span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== FEATURES GRID ==================== */}
      <section className="cv-auto relative py-20 md:py-28 bg-[#E9ECEF] border-y border-[#D6DAE0]">
        <div className="max-w-[1400px] mx-auto px-6 relative z-10">
          <div className="section-label mb-3">{h.whyBadge}</div>
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] mb-12 uppercase">
            {h.whyTitle1}
            <br />
            <span className="text-[#B45309]">{h.whyTitle2}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {h.features.map((f) => (
              <div key={f.code} className="card-industrial group">
                <div className="flex gap-4">
                  <div className="w-12 h-12 border border-[#D6DAE0] flex items-center justify-center shrink-0 group-hover:border-[#F5A800] transition-colors">
                    <span className="font-mono text-[#B45309] font-bold">{f.code}</span>
                  </div>
                  <div>
                    <h3 className="font-black text-base tracking-[-0.02em] mb-2 uppercase">{f.title}</h3>
                    <p className="font-mono text-xs text-[#4A515B] leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CUSTOMER SEGMENTS ==================== */}
      <section className="cv-auto relative py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-3">{h.segmentsBadge}</div>
          <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] mb-4 uppercase">
            {h.segmentsTitle1}
            <br />
            <span className="text-[#B45309]">{h.segmentsTitle2}</span>
          </h2>
          <p className="font-mono text-sm text-[#4A515B] max-w-[640px] mb-14">
            {h.segmentsDesc}
          </p>

          <div className="space-y-16">
            {segments.map((segment) => (
              <div key={segment.id} className="grid lg:grid-cols-5 gap-8 items-start">
                <div className="lg:col-span-2 relative overflow-hidden border border-[#D6DAE0] aspect-[4/3] bg-white">
                  <img
                    src={segment.image}
                    alt={segment.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14161A]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="hazard-stripes-thin w-16 h-1 mb-2" />
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#F5A800] uppercase">
                      {segment.tagline}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3 space-y-5">
                  <div>
                    <h3 className="text-2xl font-black tracking-[-0.03em] mb-2">{segment.name}</h3>
                    <p className="font-mono text-xs text-[#4A515B] leading-relaxed">
                      {segment.description}
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] tracking-[0.2em] text-[#B45309] font-bold mb-3">
                      [ {h.challengesLabel} ]
                    </div>
                    <div className="space-y-2">
                      {segment.painPoints.map((pp, idx) => (
                        <div key={idx} className="flex items-start gap-3 card-industrial !p-3">
                          <span className="font-mono text-[#B45309] text-xs font-bold shrink-0 mt-0.5">
                            {`0${idx + 1}`}
                          </span>
                          <span className="font-mono text-xs text-[#4A515B] leading-relaxed">{pp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    {segment.stats.map((st) => (
                      <div key={st.label} className="border border-[#D6DAE0] p-3 text-center bg-[#E9ECEF]">
                        <div className="text-lg font-black text-[#B45309] leading-none mb-1">
                          {st.value}
                        </div>
                        <div className="font-mono text-[10px] text-[#4A515B] leading-tight">
                          {st.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Link href={localizedPath(locale, "/contact")} className="btn-industrial btn-primary">
                    {segment.ctaLabel} <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== MANUFACTURING WORKFLOW ==================== */}
      <section className="cv-auto relative py-20 md:py-28 bg-[#E9ECEF] border-y border-[#D6DAE0]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <div className="section-label mb-3">{h.processBadge}</div>
              <h2 className="text-[clamp(2rem,4vw,3.4rem)] font-black leading-[0.98] tracking-[-0.03em] mb-5 uppercase">
                {h.processTitle1}
                <br />
                <span className="text-[#B45309]">{h.processTitle2}</span>
              </h2>
              <p className="font-mono text-sm text-[#4A515B] leading-relaxed max-w-[500px] mb-8">
                {h.processDesc}
              </p>
              <Link href={localizedPath(locale, "/contact")} className="btn-industrial btn-primary">
                {h.processCta} <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
            <div className="space-y-4">
              {h.reasons.map((r, i) => (
                <div key={r.title} className="card-industrial flex gap-4">
                  <div className="font-mono text-[#B45309] text-sm font-bold shrink-0 mt-0.5">
                    {`0${i + 1}`}
                  </div>
                  <div>
                    <h3 className="font-black text-sm mb-1.5 tracking-[-0.02em] uppercase">{r.title}</h3>
                    <p className="font-mono text-xs text-[#4A515B] leading-relaxed">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="cv-auto relative py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 text-center">
          <div className="section-label inline-block mb-4">{h.ctaBadge}</div>
          <h2 className="text-[clamp(2rem,5vw,3.8rem)] font-black leading-[0.96] tracking-[-0.04em] mb-5 max-w-[820px] mx-auto uppercase">
            {h.ctaTitle1} <span className="text-[#B45309]">{h.ctaTitle2}</span> {h.ctaTitle3}
          </h2>
          <p className="font-mono text-sm text-[#4A515B] max-w-[580px] mx-auto mb-9">
            {h.ctaDesc}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href={localizedPath(locale, "/contact")} className="btn-industrial btn-primary">
              {h.ctaBtn} <span aria-hidden="true">&rarr;</span>
            </Link>
            <a href={companyInfo.emailHref} className="btn-industrial">
              {companyInfo.email}
            </a>
            <a
              href={companyInfo.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-industrial"
            >
              WhatsApp {companyInfo.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
