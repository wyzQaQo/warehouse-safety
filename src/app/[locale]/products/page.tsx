import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductsView from "@/components/views/ProductsView";
import { buildPageMetadata, isNonDefaultLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  return buildPageMetadata(locale, "products");
}

export default async function LocalizedProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <ProductsView locale={locale} />;
}
