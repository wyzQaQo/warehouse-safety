import type { Metadata } from "next";
import LegalView from "@/components/views/LegalView";
import { buildPageMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata("en", "terms");

export default function EnglishTermsPage() {
  return <LegalView locale="en" kind="terms" />;
}
