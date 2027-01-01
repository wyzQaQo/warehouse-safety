"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { InlineLinkText } from "@/components/ui/InlineLinkText";
import { getLinkSpecs } from "@/data/internalLinks";
import {
  products,
  getLocalizedCategories,
  getLocalizedProduct,
  localizedGeneralFaqs,
  type CategorySlug,
} from "@/data/products";
import { SPEC_COMPARISON_BY_LOCALE } from "@/data/specComparison";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { BASE_URL, localizedPath, type Locale } from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";

interface ProductsViewProps {
  locale: Locale;
}

const VALID_SLUGS: readonly CategorySlug[] = [
  "amr-agv-corridor",
  "rack-protector",
  "warehouse-barrier",
  "safety-bollard",
];

export default function ProductsView({ locale }: ProductsViewProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const t = TRANSLATIONS[locale].productsPage;
  const il = getLinkSpecs(locale).productsPage;
  const categories = getLocalizedCategories(locale);
  const localizedProducts = products.map((p) => getLocalizedProduct(p, locale));
  const specData = SPEC_COMPARISON_BY_LOCALE[locale];
  const faqs = [...specData.complianceFaqs, ...localizedGeneralFaqs[locale].slice(0, 2)];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && (VALID_SLUGS as readonly string[]).includes(cat)) {
      setSelectedSlug(cat);
    }
  }, []);

  const filteredProducts =
    selectedSlug === "all"
      ? localizedProducts
      : localizedProducts.filter((p) => p.categorySlug === selectedSlug);

  const selectedCatData =
    selectedSlug !== "all" ? categories.find((c) => c.slug === selectedSlug) : null;

  const catalogSchema = {
    "@context": "https://schema.org",
    "@graph": [
      ...localizedProducts.map((product) => ({
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: `${BASE_URL}${product.image}`,
        category: product.localizedCategory,
        url: `${BASE_URL}${localizedPath(locale, `/products/${product.id}`)}`,
        brand: { "@type": "Brand", name: "AEGIS Industrial Safety" },
        manufacturer: { "@type": "Organization", name: "AEGIS Industrial Safety" },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />
      <main className="overflow-x-hidden w-full max-w-full">
        {/* Hero */}
        <section className="relative border-b border-[#D6DAE0]">
          <div className="absolute inset-0 grid-pattern opacity-15" aria-hidden="true" />
          <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-32 pb-14">
            <div className="section-label mb-3">{t.badge}</div>
            <h1 className="text-[clamp(2rem,5vw,3.8rem)] font-black leading-[0.95] tracking-[-0.04em] mb-5 max-w-[22ch]">
              {t.h1}
            </h1>
            <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2">
              {categories.map((cat) => (
                <div key={cat.slug} className="font-mono text-xs tracking-[0.12em] text-[#4A515B]">
                  <span className="font-bold text-[#B45309]">{cat.icon}</span>{" "}
                  {cat.name.toUpperCase()} ({cat.count})
                </div>
              ))}
            </div>
            <p className="font-mono text-sm text-[#4A515B] max-w-[68ch] leading-relaxed">
              <InlineLinkText text={t.subtitle} links={il.subtitle} />
            </p>
          </div>
        </section>

        {/* Category Filter Tabs */}
        <section className="border-b border-[#D6DAE0] bg-[#E9ECEF] sticky top-[72px] z-40">
          <div className="w-full max-w-[1400px] mx-auto px-6 py-3">
            <div
              role="tablist"
              aria-label={t.badge}
              className="flex flex-wrap items-center border border-[#D6DAE0] bg-white w-fit max-w-full"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSlug === "all"}
                onClick={() => setSelectedSlug("all")}
                className={`font-mono text-xs tracking-[0.12em] px-4 py-2.5 transition-colors cursor-pointer ${
                  selectedSlug === "all"
                    ? "bg-[#F5A800] text-[#1C1F24] font-bold"
                    : "text-[#4A515B] hover:text-[#B45309]"
                }`}
              >
                {t.allTab} ({localizedProducts.length})
              </button>
              {categories.map((cat) => {
                const active = selectedSlug === cat.slug;
                return (
                  <button
                    type="button"
                    key={cat.slug}
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSlug(cat.slug)}
                    className={`font-mono text-xs tracking-[0.12em] px-4 py-2.5 border-l border-[#D6DAE0] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#F5A800] text-[#1C1F24] font-bold"
                        : "text-[#4A515B] hover:text-[#B45309]"
                    }`}
                  >
                    {cat.icon} {cat.name.toUpperCase()} ({cat.count})
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Filtered Category Overview */}
        {selectedCatData && (
          <section className="border-b border-[#D6DAE0] bg-[#E9ECEF]">
            <div className="w-full max-w-[1400px] mx-auto px-6 py-10">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-72 h-48 shrink-0 border border-[#D6DAE0] overflow-hidden relative bg-white">
                  <img
                    src={selectedCatData.heroImage}
                    alt={selectedCatData.heroAlt}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute bottom-2 left-2 bg-[#1C1F24]/90 px-2.5 py-1 font-mono text-[#F5A800] font-black text-xs">
                    {selectedCatData.icon}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-2xl font-black tracking-[-0.03em] mb-3 uppercase">
                    {selectedCatData.name}
                  </h2>
                  <p className="font-mono text-sm text-[#4A515B] leading-relaxed mb-5 max-w-[66ch]">
                    {selectedCatData.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedCatData.keySpecs.map((spec) => (
                      <span
                        key={spec}
                        className="font-mono text-xs tracking-[0.1em] text-[#1C1F24] bg-white border border-[#D6DAE0] px-3 py-1.5"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Products Grid */}
        <section className="py-16">
          <div className="w-full max-w-[1400px] mx-auto px-6">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="font-mono text-[#4A515B] text-lg mb-2">{t.emptyTitle}</div>
                <p className="font-mono text-sm text-[#4A515B]">{t.emptySubtitle}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
                {filteredProducts.map((product) => (
                  <SpotlightCard key={product.id} className="h-full">
                    <article className="card-industrial group flex flex-col h-full">
                      {/* Image */}
                      <Link
                        href={localizedPath(locale, `/products/${product.id}`)}
                        className="relative w-full aspect-[4/3] mb-5 overflow-hidden shrink-0 bg-[#F4F5F7] border border-[#D6DAE0] block"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                          <span className="font-mono text-[10px] font-bold tracking-[0.14em] bg-white/95 text-[#1C1F24] px-2.5 py-1 border border-[#D6DAE0]">
                            {product.localizedCategory.toUpperCase()}
                          </span>
                          {product.isBlueOcean && (
                            <span className="font-mono text-[10px] font-bold tracking-[0.12em] bg-[#1C1F24] text-[#F5A800] px-2.5 py-1">
                              {t.blueOceanTag}
                            </span>
                          )}
                        </div>
                      </Link>

                      {/* Content */}
                      <div className="flex-1 flex flex-col">
                        <h3 className="text-lg font-black tracking-[-0.02em] mb-2 leading-snug">
                          <Link
                            href={localizedPath(locale, `/products/${product.id}`)}
                            className="hover:text-[#B45309] transition-colors"
                          >
                            {product.name}
                          </Link>
                        </h3>
                        <p className="font-mono text-xs text-[#4A515B] leading-relaxed mb-5 line-clamp-3">
                          <InlineLinkText
                            text={product.description}
                            links={il.cardDescription[product.id] ?? []}
                          />
                        </p>

                        {/* Key Features */}
                        <dl className="mb-5">
                          {product.features.slice(0, 4).map((f) => (
                            <div
                              key={f.label}
                              className="flex items-baseline justify-between gap-4 border-b border-[#D6DAE0] py-1.5"
                            >
                              <dt className="font-mono text-xs text-[#5C6470] shrink-0">
                                {f.label}
                              </dt>
                              <dd className="font-mono text-xs font-bold text-[#1C1F24] text-right">
                                {f.value}
                              </dd>
                            </div>
                          ))}
                        </dl>

                        {/* Applications */}
                        <div className="mb-6">
                          <div className="font-mono text-[11px] font-bold tracking-[0.14em] text-[#5C6470] mb-2">
                            {t.applicationsLabel}
                          </div>
                          <ul className="space-y-1">
                            {product.applications.slice(0, 3).map((app) => (
                              <li
                                key={app}
                                className="font-mono text-xs text-[#4A515B] border-l-2 border-[#F5A800] pl-2.5"
                              >
                                {app}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Actions */}
                        <div className="mt-auto pt-3 flex flex-wrap items-center gap-4">
                          <Link
                            href={localizedPath(locale, `/contact?product=${product.id}`)}
                            className="btn-industrial btn-primary !text-xs !px-4 !py-2.5"
                          >
                            {t.requestQuote}
                          </Link>
                          <Link
                            href={localizedPath(locale, `/products/${product.id}`)}
                            className="font-mono text-xs font-bold tracking-[0.12em] text-[#B45309] hover:text-[#1C1F24] underline underline-offset-4 transition-colors"
                          >
                            {t.viewDetails} &rarr;
                          </Link>
                        </div>
                      </div>
                    </article>
                  </SpotlightCard>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 4-Line Specification Comparison Table */}
        <section className="cv-auto border-t border-[#D6DAE0] bg-[#E9ECEF] py-16">
          <div className="w-full max-w-[1400px] mx-auto px-6">
            <div className="section-label mb-3">{t.specBadge}</div>
            <h2 className="text-2xl font-black tracking-[-0.03em] mb-8">{t.specTitle}</h2>
            <div className="overflow-x-auto border border-[#D6DAE0] bg-white">
              <table className="w-full border-collapse text-left min-w-[760px]">
                <thead>
                  <tr className="border-b border-[#D6DAE0]">
                    <th
                      scope="col"
                      className="px-4 py-3 font-mono text-xs tracking-[0.12em] text-[#4A515B] bg-[#F4F5F7]"
                    >
                      {t.specColLabel}
                    </th>
                    {specData.lines.map((line) => (
                      <th
                        scope="col"
                        key={line.slug}
                        className="px-4 py-3 font-mono text-xs tracking-[0.12em] text-[#1C1F24] bg-[#F4F5F7]"
                      >
                        {line.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {specData.rows.map((row) => (
                    <tr key={row.label} className="border-b border-[#D6DAE0] align-top">
                      <th
                        scope="row"
                        className="px-4 py-3 font-mono text-xs text-[#4A515B] font-bold"
                      >
                        {row.label}
                      </th>
                      {row.values.map((val, idx) => (
                        <td key={idx} className="px-4 py-3 font-mono text-xs text-[#1C1F24]">
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="font-mono text-xs text-[#5C6470] mt-4">{t.specFootnote}</p>
          </div>
        </section>

        {/* Market Price Benchmark */}
        <section className="cv-auto border-t border-[#D6DAE0] bg-white py-16">
          <div className="w-full max-w-[1400px] mx-auto px-6">
            <div className="section-label mb-3">{t.priceBadge}</div>
            <h2 className="text-2xl font-black tracking-[-0.03em] mb-3">{t.priceTitle}</h2>
            <p className="font-mono text-sm text-[#4A515B] max-w-[74ch] mb-8">{t.priceIntro}</p>
            <dl className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {specData.priceBands.map((band) => (
                <div key={band.area} className="border border-[#D6DAE0] p-5 bg-[#F4F5F7]">
                  <dt className="font-mono text-xs tracking-[0.12em] text-[#4A515B] mb-2">
                    {band.area}
                  </dt>
                  <dd className="text-3xl font-black tracking-[-0.03em] text-[#1C1F24] mb-1">
                    ${band.low}&ndash;${band.high}
                  </dd>
                  <div className="font-mono text-xs text-[#4A515B]">{band.unit}</div>
                  <div className="font-mono text-[11px] text-[#5C6470] mt-3 border-t border-[#D6DAE0] pt-3">
                    {band.source}
                  </div>
                </div>
              ))}
            </dl>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-[820px] mt-10">
              {specData.pricingModel.map((p) => (
                <div
                  key={p.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#D6DAE0] py-2"
                >
                  <dt className="font-mono text-xs text-[#5C6470]">{p.label}</dt>
                  <dd className="font-mono text-xs font-bold text-[#1C1F24] text-right">
                    {p.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Compliance & Engineering FAQ */}
        <section className="cv-auto border-t border-[#D6DAE0] bg-[#E9ECEF] py-16">
          <div className="w-full max-w-[1400px] mx-auto px-6">
            <div className="section-label mb-3">{t.faqBadge}</div>
            <h2 className="text-2xl font-black tracking-[-0.03em] mb-8">{t.faqTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {faqs.map((faq) => (
                <details key={faq.question} className="mwg-details border border-[#D6DAE0] bg-white p-5">
                  <summary className="font-mono text-sm font-bold text-[#1C1F24] list-none flex justify-between items-center cursor-pointer gap-3">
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

        {/* Bottom Custom CTA */}
        <section className="cv-auto py-16 border-t border-[#D6DAE0] bg-white">
          <div className="w-full max-w-[1400px] mx-auto px-6 text-center">
            <div className="section-label inline-block mb-3">{t.customBadge}</div>
            <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-black tracking-[-0.03em] mb-4 uppercase">
              {t.customTitle1} <span className="text-[#B45309]">{t.customTitle2}</span>
            </h2>
            <p className="font-mono text-sm text-[#4A515B] max-w-[64ch] mx-auto mb-8">
              {t.customDesc}
            </p>
            <Link href={localizedPath(locale, "/contact")} className="btn-industrial btn-primary">
              {t.customCta} <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
