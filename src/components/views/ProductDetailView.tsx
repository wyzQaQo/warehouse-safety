import Link from "next/link";
import { companyInfo } from "@/data/navigation";
import {
  products,
  getLocalizedProduct,
  type Product,
} from "@/data/products";
import {
  buildBreadcrumbSchema,
  buildProductSchema,
  renderJSONLD,
} from "@/lib/seo-schema";
import {
  BASE_URL,
  absoluteLocalizedUrl,
  localizedPath,
  type Locale,
} from "@/lib/i18n";
import { TRANSLATIONS } from "@/data/translations";
import InlineLinkText from "@/components/ui/InlineLinkText";
import { getLinkSpecs } from "@/data/internalLinks";

interface ProductDetailViewProps {
  locale: Locale;
  product: Product;
}

export default function ProductDetailView({ locale, product }: ProductDetailViewProps) {
  const t = TRANSLATIONS[locale].productDetail;
  const item = getLocalizedProduct(product, locale);
  const il = getLinkSpecs(locale).productPages[product.id];

  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => Number(b.categorySlug === product.categorySlug) - Number(a.categorySlug === product.categorySlug))
    .slice(0, 3)
    .map((p) => getLocalizedProduct(p, locale));

  const productSchema = buildProductSchema({
    name: item.name,
    description: item.description,
    image: `${BASE_URL}${item.image}`,
    category: item.localizedCategory,
    brand: { name: "AEGIS Industrial Safety" },
    manufacturer: { name: "AEGIS Industrial Safety" },
    offers: {
      type: "Offer",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  });

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: t.breadcrumbHome, url: absoluteLocalizedUrl(locale, "/") },
    { name: t.breadcrumbProducts, url: absoluteLocalizedUrl(locale, "/products") },
    { name: item.name, url: absoluteLocalizedUrl(locale, `/products/${item.id}`) },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJSONLD(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: renderJSONLD(breadcrumbSchema) }}
      />

      <main className="overflow-x-hidden w-full max-w-full">
        {/* Breadcrumb & Header */}
        <section className="relative border-b border-[#D6DAE0] bg-[#F4F5F7]">
          <div className="max-w-[1400px] mx-auto px-6 pt-28 pb-12">
            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5C6470] mb-6">
              <Link href={localizedPath(locale, "/")} className="hover:text-[#B45309]">
                {t.breadcrumbHome}
              </Link>
              <span aria-hidden="true">/</span>
              <Link href={localizedPath(locale, "/products")} className="hover:text-[#B45309]">
                {t.breadcrumbProducts}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={localizedPath(locale, `/products?category=${item.categorySlug}`)}
                className="hover:text-[#B45309]"
              >
                {item.localizedCategory}
              </Link>
            </nav>

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              {/* Gallery Column */}
              <div className="lg:col-span-6 space-y-4">
                <div className="aspect-[4/3] w-full border border-[#D6DAE0] bg-white overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    fetchPriority="high"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                {item.gallery.length > 1 && (
                  <div className="grid grid-cols-2 gap-4">
                    {item.gallery.map((g, idx) => (
                      <div key={idx} className="aspect-[4/3] border border-[#D6DAE0] bg-white overflow-hidden">
                        <img
                          src={g.src}
                          alt={g.alt}
                          loading="lazy"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Info Column */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="font-mono text-[10px] font-bold tracking-[0.16em] bg-white border border-[#D6DAE0] text-[#B45309] px-3 py-1">
                    {item.localizedCategory.toUpperCase()}
                  </span>
                  {item.isBlueOcean && (
                    <span className="font-mono text-[10px] font-bold tracking-[0.16em] bg-[#1C1F24] text-[#F5A800] px-3 py-1">
                      {t.blueOceanPill}
                    </span>
                  )}
                </div>

                <h1 className="text-[clamp(1.75rem,3.6vw,3rem)] font-black leading-[1.02] tracking-[-0.03em] mb-3">
                  {item.name}
                </h1>
                <p className="font-mono text-sm text-[#B45309] mb-5">
                  <InlineLinkText text={item.tagline} links={il?.tagline ?? []} />
                </p>
                <p className="font-mono text-xs sm:text-sm text-[#4A515B] leading-relaxed mb-6">
                  <InlineLinkText text={item.description} links={il?.description ?? []} />
                </p>

                {/* Highlight Features */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {item.features.map((f) => (
                    <div key={f.label} className="border border-[#D6DAE0] bg-white p-3.5">
                      <div className="font-mono text-[10px] text-[#5C6470] uppercase tracking-[0.12em]">
                        {f.label}
                      </div>
                      <div className="font-mono text-sm font-bold text-[#1C1F24] mt-1">
                        {f.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-l-4 border-[#F5A800] bg-white p-4 mb-7 border-y border-r border-[#D6DAE0]">
                  <div className="font-mono text-[10px] tracking-[0.16em] text-[#5C6470] mb-1">
                    {t.standardLabel}
                  </div>
                  <div className="font-mono text-xs font-bold text-[#1C1F24]">
                    {item.impactStandard}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={localizedPath(locale, `/contact?product=${item.id}`)}
                    className="btn-industrial btn-primary"
                  >
                    {t.requestQuoteBtn} <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <a
                    href={companyInfo.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-industrial"
                  >
                    {t.whatsappBtn}
                  </a>
                  <a href={companyInfo.emailHref} className="btn-industrial">
                    {t.emailBtn}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Specs & Mounting Notes */}
        <section className="cv-auto py-16 bg-white border-b border-[#D6DAE0]">
          <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <div className="section-label mb-3">{t.specsTitle}</div>
              <ul className="border-t border-[#D6DAE0]">
                {item.specs.map((spec) => (
                  <li
                    key={spec}
                    className="py-3 border-b border-[#D6DAE0] font-mono text-xs sm:text-sm text-[#1C1F24] flex items-start gap-3"
                  >
                    <span className="text-[#B45309] font-bold shrink-0">&gt;</span>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="card-industrial">
                <h2 className="font-mono text-xs font-bold tracking-[0.16em] text-[#B45309] mb-4">
                  [ {t.applicationsTitle} ]
                </h2>
                <ul className="space-y-2.5">
                  {item.applications.map((app) => (
                    <li
                      key={app}
                      className="font-mono text-xs text-[#4A515B] border-l-2 border-[#F5A800] pl-3 leading-relaxed"
                    >
                      {app}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-industrial bg-[#F4F5F7]">
                <h2 className="font-mono text-xs font-bold tracking-[0.16em] text-[#B45309] mb-3">
                  [ {t.mountingTitle} ]
                </h2>
                <p className="font-mono text-xs text-[#4A515B] leading-relaxed">
                  <InlineLinkText text={item.mountingNotes} links={il?.mountingNotes ?? []} />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        <section className="cv-auto py-16 bg-[#E9ECEF]">
          <div className="max-w-[1400px] mx-auto px-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <h2 className="text-xl font-black tracking-[-0.02em] uppercase">{t.relatedTitle}</h2>
              <Link
                href={localizedPath(locale, "/products")}
                className="font-mono text-xs font-bold tracking-[0.14em] text-[#B45309] hover:text-[#1C1F24]"
              >
                &larr; {t.backToCatalog}
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={localizedPath(locale, `/products/${rel.id}`)}
                  className="card-industrial group flex flex-col"
                >
                  <div className="aspect-[4/3] w-full mb-4 overflow-hidden bg-[#F4F5F7] border border-[#D6DAE0]">
                    <img
                      src={rel.image}
                      alt={rel.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="font-mono text-[10px] text-[#B45309] mb-1">
                    {rel.localizedCategory.toUpperCase()}
                  </div>
                  <h3 className="font-black text-base mb-2 group-hover:text-[#B45309] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="font-mono text-xs text-[#4A515B] line-clamp-2">{rel.tagline}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
