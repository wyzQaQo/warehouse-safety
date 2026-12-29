import type { Metadata } from "next";
import ResourcesView from "@/components/views/ResourcesView";
import { buildPageMetadata } from "@/lib/i18n";

export const metadata: Metadata = buildPageMetadata("en", "resources");

export default function EnglishResourcesPage() {
  return <ResourcesView locale="en" />;
}
