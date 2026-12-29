import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactView from "@/components/views/ContactView";
import { buildPageMetadata, isNonDefaultLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  return buildPageMetadata(locale, "contact");
}

export default async function LocalizedContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <ContactView locale={locale} />;
}
