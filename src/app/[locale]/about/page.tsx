import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutView from "@/components/views/AboutView";
import { buildPageMetadata, isNonDefaultLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  return buildPageMetadata(locale, "about");
}

export default async function LocalizedAboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <AboutView locale={locale} />;
}
