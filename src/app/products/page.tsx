"use client";

import Link from "next/link";
import { useState } from "react";
import { products, productCategories, rackProtectorFaqs } from "@/data/products";
import { specLines, specRows, marketPriceBands, pricingModel, oshaFaq } from "@/data/specComparison";
import SpotlightCard from "@/components/ui/SpotlightCard";

const productImageSchema = products.flatMap((product) =>
  product.gallery.map((image, index) => ({
    "@type": "ImageObject",
    contentUrl: `https://100guards.com${image}`,
    name: `${product.name} warehouse protection photo ${index + 1}`,
    description: `${product.name} for warehouse collision protection, rack safety, and industrial facility protection.`,
  }))
 );

const productSchema = products.map((product) => ({
  "@type": "Product",
  name: product.name,
  description: product.description,
  image: `https://100guards.com${product.image}`,
  category: product.category,
  brand: { "@type": "Brand", name: "AEGIS Industrial Safety" },
  manufacturer: { "@type": "Organization", name: "AEGIS Industrial Safety" },
}));

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const selectedCatData =
    selectedCategory !== "all"
      ? productCategories.find((c) => c.name === selectedCategory)
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              ...productImageSchema,
              ...productSchema,
              {
                "@type": "FAQPage",
                mainEntity: rackProtectorFaqs.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
              {
                "@type": "FAQPage",
                mainEntity: oshaFaq.map((faq) => ({
                  "@type": "Question",
                  name: faq.question,
                  acceptedAnswer: { "@type": "Answer", text: faq.answer },
                })),
              },
            ],
          }),
        }}
      />
    <main className="overflow-x-hidden w-full max-w-full">
      {/* Hero */}
      <section className="relative border-b border-[#D6DAE0]">
        <div className="absolute inset-0 grid-pattern opacity-10" aria-hidden="true" />
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 pt-32 pb-14">
          <div className="section-label mb-4">PRODUCT CATALOG</div>
          <h1 className="text-[clamp(2rem,5vw,4rem)] font-black leading-[0.9] tracking-[-0.04em] mb-6 max-w-[18ch]">
            Rack Protectors &amp; Warehouse Barrier Systems
          </h1>
          <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2" aria-label="Product lines">
            {productCategories.map((cat) => (
              <div key={cat.slug} className="font-mono text-[13px] tracking-[0.15em] text-[#4A515B]">
                <span className="font-bold text-[#B45309]">{cat.icon}</span>{" "}
                {cat.name.toUpperCase()} ({cat.count})
              </div>
            ))}
          </div>
          <p className="font-mono text-sm text-[#4A515B] max-w-[62ch]">
            EVERY PRODUCT ENGINEERED TO WITHSTAND REAL-WORLD IMPACT SCENARIOS. MATERIAL
            CERTIFICATIONS WITH EVERY ORDER. BOLT-ON INSTALLATION — NO DOWNTIME.
          </p>
        </div>
      </section>

      {/* Category Filter — connected segmented control */}
      <section className="border-b border-[#D6DAE0] bg-[#E9ECEF] sticky top-[72px] z-40">
        <div className="w-full max-w-[1400px] mx-auto px-6 py-3">
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-wrap items-center border border-[#D6DAE0] w-fit max-w-full"
          >
            <button
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`font-mono text-[13px] tracking-[0.15em] px-4 py-2.5 transition-colors duration-150 ${
                selectedCategory === "all"
                  ? "bg-[#F5A800] text-[#1C1F24]"
                  : "text-[#4A515B] hover:text-[#B45309]"
              }`}
            >
              ALL ({products.length})
            </button>
            {productCategories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat.slug}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`font-mono text-[13px] tracking-[0.15em] px-4 py-2.5 border-l border-[#D6DAE0] transition-colors duration-150 ${
                    active
                      ? "bg-[#F5A800] text-[#1C1F24]"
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

      {/* Category Hero (when filtered) */}
      {selectedCatData && (
        <section className="border-b border-[#D6DAE0] bg-[#E9ECEF]">
          <div className="w-full max-w-[1400px] mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-72 h-44 shrink-0 border border-[#D6DAE0] overflow-hidden relative">
                <img
                  src={selectedCatData.heroImage}
                  alt={selectedCatData.name}
                  className="w-full h-full object-contain object-center p-4 opacity-100 mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1115]/90" />
                <div className="absolute bottom-3 left-3 font-mono text-[#F5A800] font-black text-lg">
                  {selectedCatData.icon}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-2xl font-black tracking-[-0.03em] mb-3">
                  {selectedCatData.name.toUpperCase()}
                </h2>
                <p className="font-mono text-sm text-[#4A515B] leading-relaxed mb-6 max-w-[62ch]">
                  {selectedCatData.description}
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-[720px]">
                  {selectedCatData.keySpecs.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-baseline gap-3 border-b border-[#D6DAE0] pb-2"
                    >
                      <dt className="font-mono text-[13px] tracking-[0.15em] text-[#4A515B]">
                        {spec}
                      </dt>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-[#D6DAE0] bg-[#E9ECEF] py-16">
        <div className="w-full max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-4">RACK PROTECTOR FAQ</div>
          <h2 className="text-2xl font-black tracking-[-0.03em] mb-8">Selecting protection for pallet-rack traffic</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rackProtectorFaqs.map((faq) => (
              <article key={faq.question}>
                <h3 className="font-mono text-sm font-bold mb-3">{faq.question}</h3>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OSHA & COMPLIANCE FAQ — info-gain module: PAA high-frequency questions */}
      <section className="border-t border-[#D6DAE0] bg-[#E9ECEF] py-16">
        <div className="w-full max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-4">OSHA &amp; COMPLIANCE</div>
          <h2 className="text-2xl font-black tracking-[-0.03em] mb-8">
            Warehouse Racking &amp; Protection Compliance Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {oshaFaq.map((faq) => (
              <article key={faq.question} className="border border-[#D6DAE0] bg-white p-6">
                <h3 className="font-mono text-sm font-bold mb-3">{faq.question}</h3>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="w-full max-w-[1400px] mx-auto px-6">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="font-mono text-[#4A515B] text-lg mb-2">NO PRODUCTS FOUND</div>
              <p className="font-mono text-sm text-[#4A515B]">Try selecting a different category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch">
              {filteredProducts.map((product) => (
                <SpotlightCard key={product.id} className="h-full">
                  <article className="card-industrial group flex flex-col h-full">
                    {/* Image */}
                    <div className="relative w-full aspect-[4/3] lg:aspect-square mb-6 overflow-hidden shrink-0 bg-[#E9ECEF]">
                      <img
                        src={product.image}
                        alt={`${product.name} - warehouse collision protection`}
                        title={`${product.name} | AEGIS Industrial Safety`}
                        className="w-full h-full object-contain object-center p-5 opacity-100 mix-blend-multiply transition-opacity duration-500"
                      />
                      <div className="absolute bottom-3 right-3 flex gap-1" aria-label={`${product.name} product image gallery`}>
                        {product.gallery.map((image, index) => (
                          <img
                            key={image}
                            src={image}
                            alt={`${product.name} detail ${index + 1}`}
                            title={`${product.name} detail ${index + 1}`}
                            className="h-11 w-11 object-contain p-1 border border-[#D6DAE0] bg-[#E9ECEF] mix-blend-multiply"
                            loading="lazy"
                          />
                        ))}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#E9ECEF] via-transparent to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="font-mono text-[13px] tracking-[0.2em] text-[#B45309]">
                          {product.category.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col">
                      <h3 className="text-lg font-black tracking-[-0.03em] mb-3 group-hover:text-[#B45309] transition-colors duration-150 leading-tight">
                        {product.name}
                      </h3>
                      <p className="font-mono text-xs text-[#4A515B] leading-relaxed mb-6 line-clamp-3">
                        {product.description}
                      </p>

                      {/* Key Specs — plain typographic rows, no bordered chips */}
                      <dl className="mb-6">
                        {product.features.slice(0, 4).map((f) => (
                          <div
                            key={f.label}
                            className="flex items-baseline justify-between gap-4 border-b border-[#D6DAE0] py-1.5"
                          >
                            <dt className="font-mono text-[13px] tracking-[0.12em] text-[#4A515B] shrink-0">
                              {f.label}
                            </dt>
                            <dd className="font-mono text-[13px] text-[#1C1F24] text-right">
                              {f.value}
                            </dd>
                          </div>
                        ))}
                      </dl>

                      {/* Applications */}
                      <div className="mb-6">
                        <div className="font-mono text-[13px] tracking-[0.15em] text-[#4A515B] mb-2">
                          APPLICATIONS
                        </div>
                        <ul className="space-y-1">
                          {product.applications.slice(0, 3).map((app) => (
                            <li
                              key={app}
                              className="font-mono text-[13px] text-[#4A515B] border-l-2 border-[#F5A800] pl-3"
                            >
                              {app}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* CTA — one primary action, datasheet demoted to a link */}
                      <div className="mt-auto pt-2 flex items-center gap-4">
                        <Link
                          href="/contact"
                          className="btn-industrial btn-primary text-[13px] px-4 py-2.5"
                        >
                          REQUEST QUOTE
                        </Link>
                        <button className="font-mono text-[13px] tracking-[0.15em] text-[#4A515B] hover:text-[#B45309] transition-colors duration-150 underline underline-offset-4">
                          DATASHEET
                        </button>
                      </div>
                    </div>
                  </article>
                </SpotlightCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SPECIFICATION COMPARISON — info-gain module: table 0 → 1 */}
      <section className="border-t border-[#D6DAE0] bg-[#E9ECEF] py-16">
        <div className="w-full max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-4">SPECIFICATION COMPARISON</div>
          <h2 className="text-2xl font-black tracking-[-0.03em] mb-8">
            Rack Protectors, Warehouse Barriers &amp; Safety Bollards — Side by Side
          </h2>
          <div className="overflow-x-auto border border-[#D6DAE0] bg-white">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#D6DAE0]">
                  <th scope="col" className="px-4 py-3 font-mono text-[12px] tracking-[0.15em] text-[#4A515B] bg-[#F4F5F7]">
                    Specification
                  </th>
                  {specLines.map((line) => (
                    <th scope="col" key={line.slug} className="px-4 py-3 font-mono text-[12px] tracking-[0.15em] text-[#1C1F24] bg-[#F4F5F7]">
                      {line.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specRows.map((row) => (
                  <tr key={row.label} className="border-b border-[#D6DAE0] align-top">
                    <th scope="row" className="px-4 py-3 font-mono text-[13px] tracking-[0.12em] text-[#4A515B] font-bold">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td key={i} className="px-4 py-3 font-mono text-[13px] text-[#1C1F24]">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="font-mono text-xs text-[#4A515B] mt-4">
            Representative values for each product line, drawn from the on-page specification data. Confirm exact
            specification for your configuration with the engineering team before ordering.
          </p>
        </div>
      </section>

      {/* MARKET PRICE REFERENCE — info-gain module: price context (market benchmark, not AEGIS quote) */}
      <section className="border-t border-[#D6DAE0] bg-white py-16">
        <div className="w-full max-w-[1400px] mx-auto px-6">
          <div className="section-label mb-4">MARKET PRICE REFERENCE</div>
          <h2 className="text-2xl font-black tracking-[-0.03em] mb-4">
            What Do Rack Protectors Cost in the U.S. Market?
          </h2>
          <p className="font-mono text-sm text-[#4A515B] max-w-[72ch] mb-8">
            Observed U.S. distributor list prices for pallet rack protection. AEGIS products are quote-based and
            priced directly from the manufacturer — use this as a market benchmark, not an AEGIS quote.
          </p>
          <dl className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {marketPriceBands.map((band) => (
              <div key={band.area} className="border border-[#D6DAE0] p-5">
                <dt className="font-mono text-[12px] tracking-[0.15em] text-[#4A515B] mb-2">{band.area}</dt>
                <dd className="text-3xl font-black tracking-[-0.03em] text-[#1C1F24] mb-2">
                  ${band.low}&ndash;${band.high}
                </dd>
                <div className="font-mono text-xs text-[#4A515B]">{band.unit}</div>
                <div className="font-mono text-xs text-[#4A515B] mt-3 border-t border-[#D6DAE0] pt-3">
                  {band.source}
                </div>
              </div>
            ))}
          </dl>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 max-w-[720px] mt-10">
            {pricingModel.map((p) => (
              <div key={p.label} className="flex items-baseline justify-between gap-4 border-b border-[#D6DAE0] py-2">
                <dt className="font-mono text-[13px] tracking-[0.12em] text-[#4A515B]">{p.label}</dt>
                <dd className="font-mono text-[13px] text-[#1C1F24] text-right">{p.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-[#D6DAE0] bg-[#E9ECEF]">
        <div className="w-full max-w-[1400px] mx-auto px-6 text-center">
          <div className="section-label inline-block mb-4">CUSTOM REQUIREMENTS</div>
          <h2 className="text-[clamp(1.5rem,3vw,2.5rem)] font-black tracking-[-0.03em] mb-4">
            NEED CUSTOM <span className="text-[#B45309]">DIMENSIONS?</span>
          </h2>
          <p className="font-mono text-sm text-[#4A515B] max-w-[62ch] mx-auto mb-8">
            OUR ENGINEERING TEAM CAN MODIFY ANY PRODUCT ACROSS ALL THREE LINES TO YOUR EXACT
            WAREHOUSE SPECIFICATIONS. SEND US YOUR LAYOUT DRAWINGS.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setSelectedCategory(cat.name)}
                className="font-mono text-[13px] tracking-[0.15em] text-[#4A515B] hover:text-[#B45309] transition-colors duration-150"
              >
                {cat.icon} {cat.name.toUpperCase()}
              </button>
            ))}
          </div>
          <Link href="/contact" className="btn-industrial btn-primary">
            CONTACT ENGINEERING <span>&rarr;</span>
          </Link>
        </div>
      </section>
    </main>
    </>
  );
}
