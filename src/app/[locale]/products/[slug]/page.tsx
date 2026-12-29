import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/views/ProductDetailView";
import { products, getProductBySlug, getLocalizedProduct } from "@/data/products";
import {
  NON_DEFAULT_LOCALES,
  buildProductMetadata,
  isNonDefaultLocale,
} from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.flatMap((locale) =>
    products.map((product) => ({ locale, slug: product.id }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const product = getProductBySlug(slug);
  if (!product) return {};
  const loc = getLocalizedProduct(product, locale);
  return buildProductMetadata(
    locale,
    product.id,
    loc.name,
    loc.description,
    product.image,
    loc.imageAlt
  );
}

export default async function LocalizedProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  const product = getProductBySlug(slug);
  if (!product) notFound();
  return <ProductDetailView locale={locale} product={product} />;
}
