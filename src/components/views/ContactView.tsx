"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { companyInfo } from "@/data/navigation";
import {
  products,
  getLocalizedCategories,
  getLocalizedProduct,
} from "@/data/products";
import { localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";
import InlineLinkText from "@/components/ui/InlineLinkText";
import { getLinkSpecs } from "@/data/internalLinks";

interface ContactViewProps {
  locale: Locale;
}

export default function ContactView({ locale }: ContactViewProps) {
  const t = TRANSLATIONS[locale].contact;
  const il = getLinkSpecs(locale).contact;
  const categories = getLocalizedCategories(locale);
  const localizedProducts = products.map((p) => getLocalizedProduct(p, locale));

  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState("RFQ-100GUARDS");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    product: "",
    quantity: "",
    message: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prod = params.get("product");
    if (prod) {
      setFormData((prev) => ({ ...prev, product: prod }));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRefCode(`RFQ-${Date.now().toString(36).toUpperCase()}`);
    setSubmitted(true);
  };

  if (submitted) {
    const mailtoSubject = encodeURIComponent(`[${refCode}] Warehouse Safety Quote Request`);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone/WhatsApp: ${formData.phone}\nProduct: ${formData.product}\nEst. Quantity: ${formData.quantity}\nDetails:\n${formData.message}`
    );

    return (
      <main className="overflow-x-hidden w-full max-w-full">
        <section className="min-h-[78vh] flex items-center justify-center py-28">
          <div className="text-center max-w-[580px] mx-auto px-6">
            <div className="w-20 h-20 border-4 border-[#15803D] flex items-center justify-center mx-auto mb-7 bg-white">
              <span className="font-mono text-[#15803D] text-3xl font-bold">&#10003;</span>
            </div>
            <div className="section-label mb-3">{t.successBadge}</div>
            <h1 className="text-[clamp(1.6rem,3.5vw,2.6rem)] font-black leading-[0.98] tracking-[-0.03em] mb-4 uppercase">
              {t.successTitle1} <span className="text-[#15803D]">{t.successTitle2}</span>
            </h1>
            <p className="font-mono text-sm text-[#4A515B] mb-7 leading-relaxed">{t.successDesc}</p>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              <a
                href={`mailto:${companyInfo.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="btn-industrial btn-primary"
              >
                {t.successActionEmail}
              </a>
              <a
                href={companyInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-industrial"
              >
                {t.successActionWa}
              </a>
            </div>
            <p className="font-mono text-xs text-[#5C6470]">REF: {refCode}</p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="overflow-x-hidden w-full max-w-full">
      {/* Hero */}
      <section className="relative min-h-[36vh] flex items-center border-b border-[#D6DAE0]">
        <div className="absolute inset-0 grid-pattern opacity-15" aria-hidden="true" />
        <div className="max-w-[1400px] mx-auto px-6 pt-32 pb-14 w-full relative z-10">
          <div className="section-label mb-3">{t.badge}</div>
          <h1 className="text-[clamp(2rem,4.6vw,3.6rem)] font-black leading-[0.95] tracking-[-0.04em] mb-4">
            {t.h1}
          </h1>
          <p className="font-mono text-sm text-[#4A515B] max-w-[66ch] leading-relaxed">
            <InlineLinkText text={t.subtitle} links={il.subtitle} />
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* RFQ Form with modern :user-invalid + :has(:user-invalid) + field-sizing: content */}
            <div className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="rfq-form space-y-6">
                <div
                  role="alert"
                  className="rfq-invalid-banner border border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B] px-4 py-3 font-mono text-xs"
                >
                  {t.invalidBanner}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="rfq-name"
                      className="block font-mono text-[11px] tracking-[0.14em] text-[#4A515B] mb-2"
                    >
                      [ {t.nameLabel} ] *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="rfq-input"
                      placeholder={t.namePlaceholder}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rfq-email"
                      className="block font-mono text-[11px] tracking-[0.14em] text-[#4A515B] mb-2"
                    >
                      [ {t.emailLabel} ] *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="rfq-input"
                      placeholder={t.emailPlaceholder}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="rfq-company"
                      className="block font-mono text-[11px] tracking-[0.14em] text-[#4A515B] mb-2"
                    >
                      [ {t.companyLabel} ]
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="rfq-input"
                      placeholder={t.companyPlaceholder}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block font-mono text-[11px] tracking-[0.14em] text-[#4A515B] mb-2"
                    >
                      [ {t.phoneLabel} ]
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="rfq-input"
                      placeholder={t.phonePlaceholder}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="rfq-product"
                      className="block font-mono text-[11px] tracking-[0.14em] text-[#4A515B] mb-2"
                    >
                      [ {t.productLabel} ]
                    </label>
                    <select
                      id="rfq-product"
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className="rfq-select"
                    >
                      <option value="">{t.productDefault}</option>
                      {localizedProducts.map((prod) => (
                        <option key={prod.id} value={prod.id}>
                          {prod.name}
                        </option>
                      ))}
                      <option value="custom-project">{t.productCustom}</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="rfq-qty"
                      className="block font-mono text-[11px] tracking-[0.14em] text-[#4A515B] mb-2"
                    >
                      [ {t.qtyLabel} ]
                    </label>
                    <input
                      id="rfq-qty"
                      type="text"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="rfq-input"
                      placeholder={t.qtyPlaceholder}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-message"
                    className="block font-mono text-[11px] tracking-[0.14em] text-[#4A515B] mb-2"
                  >
                    [ {t.detailsLabel} ] *
                  </label>
                  <textarea
                    id="rfq-message"
                    required
                    minLength={10}
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="rfq-textarea"
                    placeholder={t.detailsPlaceholder}
                  />
                </div>

                <button type="submit" className="btn-industrial btn-primary w-full text-sm">
                  {t.submitBtn} <span aria-hidden="true">&rarr;</span>
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card-industrial">
                <h2 className="font-black text-sm mb-4 tracking-[-0.02em]">
                  {t.directContactTitle}
                </h2>
                <div className="space-y-3 font-mono text-xs text-[#4A515B]">
                  <div>
                    <span className="text-[#B45309] font-bold">[EMAIL]</span>{" "}
                    <a
                      href={companyInfo.emailHref}
                      className="text-[#1C1F24] underline underline-offset-4 hover:text-[#B45309]"
                    >
                      {companyInfo.email}
                    </a>
                  </div>
                  <div>
                    <span className="text-[#B45309] font-bold">[WHATSAPP]</span>{" "}
                    <a
                      href={companyInfo.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1C1F24] underline underline-offset-4 hover:text-[#15803D]"
                    >
                      {companyInfo.whatsapp}
                    </a>
                  </div>
                  <div>
                    <span className="text-[#B45309] font-bold">[TEL]</span>{" "}
                    <a href={companyInfo.phoneHref} className="text-[#1C1F24] hover:text-[#B45309]">
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              <a
                href={companyInfo.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="card-industrial flex items-center gap-4 border-[#15803D]/50 hover:border-[#15803D] transition-colors"
              >
                <div className="w-12 h-12 bg-[#15803D] flex items-center justify-center shrink-0">
                  <span className="text-white font-mono font-bold text-sm">WA</span>
                </div>
                <div>
                  <div className="font-black text-sm mb-0.5 text-[#1C1F24]">{t.waCardTitle}</div>
                  <div className="font-mono text-xs text-[#15803D] font-bold">{t.waCardSub}</div>
                </div>
              </a>

              <div className="card-industrial">
                <h2 className="font-black text-sm mb-3 tracking-[-0.02em]">{t.deskTitle}</h2>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed">
                  {companyInfo.address}{" "}
                  <InlineLinkText text={t.originLine} links={il.originLine} />
                </p>
              </div>

              <div className="card-industrial">
                <h2 className="font-black text-sm mb-3 tracking-[-0.02em]">{t.hoursTitle}</h2>
                <div className="space-y-1.5 font-mono text-xs text-[#4A515B]">
                  {t.hoursLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Internal Links */}
      <section className="cv-auto py-16 bg-[#E9ECEF] border-t border-[#D6DAE0]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-6">{t.browseLinesBadge}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={localizedPath(locale, `/products?category=${cat.slug}`)}
                className="card-industrial group"
              >
                <h3 className="font-black text-sm mb-2 group-hover:text-[#B45309] transition-colors">
                  {cat.name} &rarr;
                </h3>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="cv-auto py-16">
        <div className="max-w-[920px] mx-auto px-6">
          <div className="section-label mb-3">{t.faqBadge}</div>
          <h2 className="text-[clamp(1.6rem,3vw,2.5rem)] font-black leading-[0.98] tracking-[-0.03em] mb-8 uppercase">
            {t.faqTitle1} <span className="text-[#B45309]">{t.faqTitle2}</span>
          </h2>
          <div className="space-y-3">
            {t.faqs.map((faq) => (
              <details key={faq.q} className="mwg-details card-industrial group cursor-pointer">
                <summary className="font-black text-sm tracking-[-0.01em] py-1 list-none flex justify-between items-center gap-4 group-hover:text-[#B45309] transition-colors">
                  <span>{faq.q}</span>
                  <span className="mwg-details-icon font-mono text-[#B45309] text-lg transition-transform shrink-0">
                    +
                  </span>
                </summary>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed mt-3 pt-3 border-t border-[#D6DAE0]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
