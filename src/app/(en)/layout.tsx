import type { Metadata } from "next";
import type { ReactNode } from "react";
import DocumentShell from "@/components/layout/DocumentShell";
import { BASE_URL } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  verification: { google: "Y5pzuuZFr2zbza9G3Ww5ffS5g9cKKw4fx0P2U4QEN9s" },
};

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="en">{children}</DocumentShell>;
}
