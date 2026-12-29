import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import DocumentShell from "@/components/layout/DocumentShell";
import {
  BASE_URL,
  NON_DEFAULT_LOCALES,
  isNonDefaultLocale,
} from "@/lib/i18n";

export const dynamicParams = false;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  verification: { google: "Y5pzuuZFr2zbza9G3Ww5ffS5g9cKKw4fx0P2U4QEN9s" },
};

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export default async function LocalizedRootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) {
    notFound();
  }
  return <DocumentShell locale={locale}>{children}</DocumentShell>;
}
