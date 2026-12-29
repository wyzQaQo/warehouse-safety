import Link from "next/link";
import { companyInfo } from "@/data/navigation";
import { localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";

interface LegalViewProps {
  locale: Locale;
  kind: "privacy" | "terms";
}

export default function LegalView({ locale, kind }: LegalViewProps) {
  const legal = TRANSLATIONS[locale].legal;
  const nav = TRANSLATIONS[locale].nav;
  const badge = kind === "privacy" ? legal.privacyBadge : legal.termsBadge;
  const title = kind === "privacy" ? legal.privacyTitle : legal.termsTitle;
  const updated = kind === "privacy" ? legal.privacyUpdated : legal.termsUpdated;
  const sections = kind === "privacy" ? legal.privacySections : legal.termsSections;

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      <section className="relative border-b border-[#D6DAE0]">
        <div className="max-w-[960px] mx-auto px-6 pt-32 pb-12">
          <div className="section-label mb-3">{badge}</div>
          <h1 className="text-[clamp(1.8rem,4vw,3rem)] font-black leading-[1.02] tracking-[-0.03em] mb-3">
            {title}
          </h1>
          <p className="font-mono text-xs text-[#5C6470]">{updated}</p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[960px] mx-auto px-6 space-y-6">
          {sections.map((sec) => (
            <article key={sec.heading} className="card-industrial">
              <h2 className="font-black text-base mb-2.5">{sec.heading}</h2>
              <p className="font-mono text-xs sm:text-sm text-[#4A515B] leading-relaxed">
                {sec.body}
              </p>
            </article>
          ))}

          <div className="flex flex-wrap gap-4 pt-4">
            <a href={companyInfo.emailHref} className="btn-industrial btn-primary">
              {companyInfo.email}
            </a>
            <Link href={localizedPath(locale, "/contact")} className="btn-industrial">
              {nav.contact}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
