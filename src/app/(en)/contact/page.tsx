import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";
import { buildPageMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata("en", "contact");

export default function EnglishContactPage() {
  return <ContactView locale="en" />;
}
