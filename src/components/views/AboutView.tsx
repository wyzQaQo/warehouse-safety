import Link from "next/link";
import { InlineLinkText } from "@/components/ui/InlineLinkText";
import { getLinkSpecs } from "@/data/internalLinks";
import { certifications } from "@/data/navigation";
import { getLocalizedCategories, localizedGeneralFaqs } from "@/data/products";
import { localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";

interface AboutViewProps {
  locale: Locale;
}

export default function AboutView({ locale }: AboutViewProps) {
  const dict = TRANSLATIONS[locale];
  const t = dict.about;
  const il = getLinkSpecs(locale).about;
  const categories = getLocalizedCategories(locale);
  const faqs = localizedGeneralFaqs[locale];

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      {/* Hero */}
      <section className="relative min-h-[38vh] flex items-center border-b border-[#D6DAE0]">
        <div className="absolute inset-0 grid-pattern opacity-15" aria-hidden="true" />
        <div className="max-w-[1400px] mx-auto px-6 pt-32 pb-14 w-full relative z-10">
          <div className="section-label mb-3">{t.badge}</div>
          <h1 className="text-[clamp(2rem,4.6vw,3.6rem)] font-black leading-[0.95] tracking-[-0.04em] mb-4 max-w-[22ch]">
            {t.h1}
          </h1>
          <p className="font-mono text-sm text-[#4A515B] max-w-[66ch] leading-relaxed">
            <InlineLinkText text={t.subtitle} links={il.subtitle} />
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-[#D6DAE0] bg-[#E9ECEF]">
        <div className="max-w-[1400px] mx-auto px-6 py-10">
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

      {/* Engineering & Fabrication */}
      <section id="factory" className="cv-auto py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div className="section-label mb-3">{t.engineeringBadge}</div>
              <h2 className="text-[clamp(1.6rem,3vw,2.6rem)] font-black leading-[0.98] tracking-[-0.03em] mb-5 uppercase">
                {t.engineeringTitle1}{" "}
                <span className="text-[#B45309]">{t.engineeringTitle2}</span>
              </h2>
              <p className="font-mono text-xs sm:text-sm text-[#4A515B] leading-relaxed mb-6">
                <InlineLinkText text={t.engineeringDesc} links={il.engineeringDesc} />
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {t.capabilities.map((item) => (
                  <div key={item} className="flex items-center gap-2 bg-[#E9ECEF] p-3 border border-[#D6DAE0]">
                    <span className="text-[#B45309] font-mono text-xs font-bold">&gt;</span>
                    <span className="font-mono text-[11px] tracking-[0.08em] text-[#1C1F24]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="border border-[#D6DAE0] overflow-hidden bg-white aspect-[4/3]">
              <img
                src="/images/warehouse-protection/warehouse-safety-scene.webp"
                alt={t.facilityImgAlt}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Standards */}
      <section id="specs" className="cv-auto py-20 bg-[#E9ECEF] border-y border-[#D6DAE0]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-8">{t.standardsBadge}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((cert) => (
              <div key={cert.name} className="card-industrial text-center py-7">
                <div className="w-14 h-14 border-2 border-[#F5A800] flex items-center justify-center mx-auto mb-4">
                  <span className="font-mono text-[#B45309] text-lg font-bold">
                    {cert.name.split(" ")[0].charAt(0)}
                  </span>
                </div>
                <h3 className="font-black text-sm mb-1.5">{cert.name}</h3>
                <p className="font-mono text-xs text-[#5C6470]">{cert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="cv-auto py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-8">{t.industriesBadge}</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[1px] bg-[#D6DAE0] border border-[#D6DAE0]">
            {t.industries.map((ind) => (
              <div
                key={ind}
                className="bg-[#F4F5F7] p-7 flex items-center justify-center text-center hover:bg-white transition-colors"
              >
                <span className="font-mono text-xs tracking-[0.12em] text-[#4A515B] font-bold">
                  {ind}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Lines Internal Links */}
      <section className="cv-auto py-20 bg-[#E9ECEF] border-y border-[#D6DAE0]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-8">{t.solutionsBadge}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={localizedPath(locale, `/products?category=${cat.slug}`)}
                className="card-industrial group flex flex-col"
              >
                <span className="font-mono text-xs font-bold text-[#B45309] mb-2">
                  [{cat.icon}]
                </span>
                <h3 className="font-black text-base mb-2 group-hover:text-[#B45309] transition-colors">
                  {cat.name}
                </h3>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed mb-4 flex-1">
                  {cat.description}
                </p>
                <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-[#B45309]">
                  {cat.name.toUpperCase()} &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cv-auto py-20">
        <div className="max-w-[920px] mx-auto px-6">
          <div className="section-label mb-3">{t.faqBadge}</div>
          <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-black leading-[0.98] tracking-[-0.03em] mb-10 uppercase">
            {t.faqTitle1} <span className="text-[#B45309]">{t.faqTitle2}</span>
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="mwg-details card-industrial group cursor-pointer">
                <summary className="font-black text-sm tracking-[-0.01em] py-1 list-none flex justify-between items-center gap-4 group-hover:text-[#B45309] transition-colors">
                  <span>{faq.question}</span>
                  <span className="mwg-details-icon font-mono text-[#B45309] text-lg transition-transform shrink-0">
                    +
                  </span>
                </summary>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed mt-3 pt-3 border-t border-[#D6DAE0]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
