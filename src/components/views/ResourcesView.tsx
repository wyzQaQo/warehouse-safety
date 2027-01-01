import Link from "next/link";
import { localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";
import InlineLinkText from "@/components/ui/InlineLinkText";
import { getLinkSpecs } from "@/data/internalLinks";

interface ResourcesViewProps {
  locale: Locale;
}

export default function ResourcesView({ locale }: ResourcesViewProps) {
  const t = TRANSLATIONS[locale].resources;
  const il = getLinkSpecs(locale).resources;

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <section className="relative min-h-[36vh] flex items-center border-b border-[#D6DAE0]">
        <div className="absolute inset-0 grid-pattern opacity-15" aria-hidden="true" />
        <div className="max-w-[1100px] mx-auto px-6 pt-32 pb-14 w-full relative z-10">
          <div className="section-label mb-3">{t.badge}</div>
          <h1 className="text-[clamp(2rem,4.6vw,3.6rem)] font-black leading-[0.95] tracking-[-0.04em] mb-5 uppercase">
            {t.h1Part1}
            <span className="text-[#B45309]">{t.h1Part2}</span>
          </h1>
          <p className="font-mono text-sm text-[#4A515B] max-w-[70ch] leading-relaxed">
            <InlineLinkText text={t.subtitle} links={il.subtitle} />
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-[1100px] mx-auto px-6 space-y-8">
          {t.guides.map((guide, gi) => (
            <article key={guide.title} className="card-industrial">
              <div className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#B45309] mb-2">
                [ {guide.tag} ]
              </div>
              <h2 className="font-black text-xl sm:text-2xl mb-3">{guide.title}</h2>
              <p className="font-mono text-xs sm:text-sm text-[#4A515B] leading-relaxed mb-5">
                <InlineLinkText text={guide.summary} links={il.guides[gi]?.summary ?? []} />
              </p>
              <ul className="space-y-2.5 mb-5">
                {guide.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="font-mono text-xs text-[#1C1F24] border-l-2 border-[#F5A800] pl-3 leading-relaxed"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[11px] text-[#5C6470] border-t border-[#D6DAE0] pt-3">
                <InlineLinkText text={guide.note} links={il.guides[gi]?.note ?? []} />
              </p>
            </article>
          ))}

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link href={localizedPath(locale, "/products")} className="btn-industrial btn-primary">
              {t.ctaProducts} <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link href={localizedPath(locale, "/contact")} className="btn-industrial">
              {t.ctaQuote} <span aria-hidden="true">&rarr;</span>
            </Link>
            <Link
              href={localizedPath(locale, "/about")}
              className="font-mono text-xs font-bold tracking-[0.14em] text-[#B45309] hover:text-[#1C1F24]"
            >
              {t.ctaAbout} &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
