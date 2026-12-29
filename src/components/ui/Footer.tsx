import Link from "next/link";
import { companyInfo, certifications } from "@/data/navigation";
import { SUPPORTED_LOCALES, LOCALE_LABELS, localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";

interface FooterProps {
  locale: Locale;
}

export default function Footer({ locale }: FooterProps) {
  const t = TRANSLATIONS[locale];
  const nav = t.nav;
  const f = t.footer;

  const links = [
    { label: nav.amr, href: localizedPath(locale, "/products?category=amr-agv-corridor") },
    { label: nav.rack, href: localizedPath(locale, "/products?category=rack-protector") },
    { label: nav.barrier, href: localizedPath(locale, "/products?category=warehouse-barrier") },
    { label: nav.bollard, href: localizedPath(locale, "/products?category=safety-bollard") },
    { label: nav.resources, href: localizedPath(locale, "/resources") },
    { label: nav.about, href: localizedPath(locale, "/about") },
    { label: nav.contact, href: localizedPath(locale, "/contact") },
  ];

  return (
    <footer className="bg-[#1C1F24] border-t border-[#3A3A3A] text-white">
      <div className="hazard-stripes h-[4px] w-full" />

      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-[36px] h-[36px] border border-[#F5A800] flex items-center justify-center">
                <span className="font-mono text-[#F5A800] text-sm font-bold">AG</span>
              </div>
              <div>
                <div className="text-white font-black text-xs tracking-[0.15em]">
                  {companyInfo.shortName}
                </div>
                <div className="text-[#9AA3AE] font-mono text-[9px] tracking-[0.12em]">
                  100GUARDS.COM
                </div>
              </div>
            </div>
            <p className="font-mono text-xs leading-relaxed text-[#C2C9D1] mb-5 max-w-[290px]">
              {f.tagline}
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORTED_LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={localizedPath(loc, "/")}
                  hrefLang={loc}
                  className={`font-mono text-[10px] px-2.5 py-1 border transition-colors ${
                    loc === locale
                      ? "border-[#F5A800] text-[#F5A800]"
                      : "border-[#3E4550] text-[#C2C9D1] hover:border-[#F5A800] hover:text-white"
                  }`}
                >
                  {LOCALE_LABELS[loc].nativeName}
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] text-[#9AA3AE] mb-5">
              [ {f.navTitle} ]
            </h4>
            <div className="space-y-2.5">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block font-mono text-xs text-[#C2C9D1] hover:text-[#F5A800] transition-colors"
                >
                  &gt; {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Direct Contact */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] text-[#9AA3AE] mb-5">
              [ {f.contactTitle} ]
            </h4>
            <div className="space-y-3 font-mono text-xs text-[#C2C9D1]">
              <p>
                E:{" "}
                <a
                  href={companyInfo.emailHref}
                  className="text-white hover:text-[#F5A800] underline underline-offset-4 transition-colors"
                >
                  {companyInfo.email}
                </a>
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href={companyInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#F5A800] underline underline-offset-4 transition-colors"
                >
                  {companyInfo.whatsapp}
                </a>
              </p>
              <p>
                Tel:{" "}
                <a
                  href={companyInfo.phoneHref}
                  className="text-[#C2C9D1] hover:text-[#F5A800] transition-colors"
                >
                  {companyInfo.phone}
                </a>
              </p>
              <p className="mt-4 leading-relaxed text-[#9AA3AE]">{f.directDesk}</p>
            </div>
          </div>

          {/* Standards */}
          <div>
            <h4 className="font-mono text-[10px] tracking-[0.25em] text-[#9AA3AE] mb-5">
              [ {f.standardsTitle} ]
            </h4>
            <div className="space-y-2.5">
              {certifications.map((cert) => (
                <div key={cert.name} className="flex items-start gap-2 text-xs">
                  <span className="text-[#F5A800] font-mono mt-0.5">&#10003;</span>
                  <div>
                    <span className="font-mono text-[#EAEAEA] text-[11px]">{cert.name}</span>
                    <span className="block text-[#9AA3AE] text-[10px] leading-snug">
                      {cert.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#3A3A3A] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] text-[#9AA3AE] tracking-[0.1em]">
            &copy; 2026 {companyInfo.name}. {f.rights}
          </p>
          <div className="flex flex-wrap gap-6">
            <Link
              href={localizedPath(locale, "/privacy")}
              className="font-mono text-[10px] text-[#C2C9D1] hover:text-[#F5A800] transition-colors"
            >
              {f.privacyLabel}
            </Link>
            <Link
              href={localizedPath(locale, "/terms")}
              className="font-mono text-[10px] text-[#C2C9D1] hover:text-[#F5A800] transition-colors"
            >
              {f.termsLabel}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
