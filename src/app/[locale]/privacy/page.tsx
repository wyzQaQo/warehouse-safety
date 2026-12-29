import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalView from "@/components/views/LegalView";
import { buildPageMetadata, isNonDefaultLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  return buildPageMetadata(locale, "privacy");
}

export default async function LocalizedPrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <LegalView locale={locale} kind="privacy" />;
}
