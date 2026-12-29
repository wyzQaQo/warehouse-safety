import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ResourcesView from "@/components/views/ResourcesView";
import { buildPageMetadata, isNonDefaultLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  return buildPageMetadata(locale, "resources");
}

export default async function LocalizedResourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <ResourcesView locale={locale} />;
}
