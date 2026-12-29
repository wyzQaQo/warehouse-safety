import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";
import { buildPageMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata("en", "about");

export default function EnglishAboutPage() {
  return <AboutView locale="en" />;
}
