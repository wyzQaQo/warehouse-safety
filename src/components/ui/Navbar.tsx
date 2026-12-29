"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { companyInfo } from "@/data/navigation";
import {
  SUPPORTED_LOCALES,
  LOCALE_LABELS,
  localizedPath,
  stripLocaleFromPathname,
  type Locale,
} from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";

interface NavbarProps {
  locale: Locale;
}

export default function Navbar({ locale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || "/";
  const t = TRANSLATIONS[locale].nav;

  const basePath = stripLocaleFromPathname(pathname);

  const links = [
    { key: "amr", label: t.amr, href: localizedPath(locale, "/products?category=amr-agv-corridor") },
    { key: "rack", label: t.rack, href: localizedPath(locale, "/products?category=rack-protector") },
    { key: "barrier", label: t.barrier, href: localizedPath(locale, "/products?category=warehouse-barrier") },
    { key: "bollard", label: t.bollard, href: localizedPath(locale, "/products?category=safety-bollard") },
    { key: "resources", label: t.resources, href: localizedPath(locale, "/resources") },
    { key: "about", label: t.about, href: localizedPath(locale, "/about") },
    { key: "contact", label: t.contact, href: localizedPath(locale, "/contact") },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#F4F5F7]/95 backdrop-blur border-b border-[#D6DAE0]"
            : "bg-[#F4F5F7]/85 backdrop-blur-sm border-b border-[#D6DAE0]/60"
        }`}
        style={{ height: "72px" }}
      >
        <nav className="max-w-[1400px] mx-auto h-full flex items-center justify-between px-4 xl:px-6 gap-3">
          {/* Logo */}
          <Link href={localizedPath(locale, "/")} className="flex items-center gap-2.5 shrink-0 group">
            <img
              src="/logo.svg"
              alt={t.logoAlt}
              width={28}
              height={28}
              className="w-7 h-7 rounded-md shrink-0"
              data-site-logo
            />
            <div className="w-9 h-9 border border-[#F5A800] flex items-center justify-center relative overflow-hidden shrink-0">
              <div className="hazard-stripes-thin w-full h-full absolute inset-0 opacity-20" />
              <span className="relative font-mono text-[#B45309] text-sm font-bold tracking-tighter">
                AG
              </span>
            </div>
            <div className="hidden sm:block">
              <div className="text-[#1C1F24] font-black text-xs tracking-[0.2em] leading-none">
                {companyInfo.shortName}
              </div>
              <div className="text-[#5C6470] font-mono text-[9px] tracking-[0.12em] mt-0.5">
                100GUARDS.COM
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-5">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={`font-mono text-[11px] tracking-[0.14em] transition-colors duration-200 relative group whitespace-nowrap ${
                  link.key === "amr"
                    ? "text-[#B45309] font-bold hover:text-[#1C1F24]"
                    : "text-[#4A515B] hover:text-[#B45309]"
                }`}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#F5A800] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Language Switcher + CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div
              role="navigation"
              aria-label={t.langSwitchAria}
              className="inline-flex items-center border border-[#D6DAE0] bg-white"
            >
              {SUPPORTED_LOCALES.map((loc) => {
                const active = loc === locale;
                return (
                  <Link
                    key={loc}
                    href={localizedPath(loc, basePath)}
                    hrefLang={loc}
                    aria-current={active ? "page" : undefined}
                    className={`font-mono text-[10px] tracking-[0.1em] px-2.5 py-1.5 transition-colors ${
                      active
                        ? "bg-[#1C1F24] text-[#F5A800] font-bold"
                        : "text-[#4A515B] hover:text-[#B45309] hover:bg-[#F4F5F7]"
                    }`}
                  >
                    {LOCALE_LABELS[loc].code}
                  </Link>
                );
              })}
            </div>
            <Link
              href={localizedPath(locale, "/contact")}
              className="font-mono text-[10px] font-bold tracking-[0.16em] bg-[#F5A800] text-[#1C1F24] px-4 py-2.5 hover:bg-[#FFC400] transition-colors duration-200 whitespace-nowrap"
            >
              {t.requestQuote}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <div
              role="navigation"
              aria-label={t.langSwitchAria}
              className="inline-flex lg:hidden items-center border border-[#D6DAE0] bg-white"
            >
              {SUPPORTED_LOCALES.map((loc) => {
                const active = loc === locale;
                return (
                  <Link
                    key={loc}
                    href={localizedPath(loc, basePath)}
                    hrefLang={loc}
                    aria-current={active ? "page" : undefined}
                    className={`font-mono text-[10px] px-2 py-1 ${
                      active
                        ? "bg-[#1C1F24] text-[#F5A800] font-bold"
                        : "text-[#4A515B]"
                    }`}
                  >
                    {LOCALE_LABELS[loc].code}
                  </Link>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex flex-col gap-1.5 p-2"
              aria-label={t.menuAria}
              aria-expanded={mobileOpen}
            >
              <span
                className={`w-6 h-[2px] bg-[#1C1F24] transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-[5px]" : ""
                }`}
              />
              <span
                className={`w-6 h-[2px] bg-[#1C1F24] transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-6 h-[2px] bg-[#1C1F24] transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""
                }`}
              />
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Drawer */}
        <div
          className={`xl:hidden fixed top-[72px] left-0 right-0 bg-[#F4F5F7] border-b border-[#D6DAE0] transition-all duration-300 overflow-hidden shadow-lg ${
            mobileOpen ? "max-h-[540px]" : "max-h-0"
          }`}
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`font-mono text-sm tracking-[0.16em] transition-colors ${
                  link.key === "amr"
                    ? "text-[#B45309] font-bold"
                    : "text-[#4A515B] hover:text-[#B45309]"
                }`}
              >
                &gt; {link.label}
              </Link>
            ))}
            <Link
              href={localizedPath(locale, "/contact")}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-xs font-bold tracking-[0.18em] bg-[#F5A800] text-[#1C1F24] px-5 py-3 text-center hover:bg-[#FFC400] transition-colors mt-2"
            >
              {t.requestQuote}
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
