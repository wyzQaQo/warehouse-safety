import type { Metadata } from "next";
import HomeView from "@/components/views/HomeView";
import { buildPageMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata("en", "home");

export default function EnglishHomePage() {
  return <HomeView locale="en" />;
}
