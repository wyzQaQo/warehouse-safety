import type { ReactNode } from "react";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import QuickInquiryPopover from "@/components/ui/QuickInquiryPopover";
import GoogleAnalytics from "@/app/components/GoogleAnalytics";
import { companyInfo } from "@/data/navigation";
import { localizedGeneralFaqs } from "@/data/products";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildFAQSchema,
  renderJSONLD,
} from "@/lib/seo-schema";
import { BASE_URL, absoluteLocalizedUrl, type Locale } from "@/lib/i18n";
import "@/app/globals.css";

interface DocumentShellProps {
  locale: Locale;
  children: ReactNode;
}

const ORG_DESCRIPTIONS: Record<Locale, string> = {
  en: "Manufacturer of Q345 steel rack protectors, AMR/AGV corridor memory-polymer guardrails, modular warehouse barriers, and PE100 safety bollards for global logistics hubs.",
  de: "Hersteller von Q345-Stahl-Regalanfahrschutz, flexiblen AMR/AGV-Memory-Polymer-Rammschutzgeländern, modularen Schutzplanken und PE100-Sicherheitspollern.",
  fr: "Fabricant de sabots de rayonnage acier Q345, barrières polymère à mémoire de forme pour couloirs AMR/AGV, garde-corps modulaires et potelets PE100.",
  nl: "Fabrikant van Q345 stalen stellingbescherming, flexibele memory-polymeer AMR/AGV-barrières, modulaire aanrijdhekwerken en PE100 veiligheidspalen.",
};

export default function DocumentShell({ locale, children }: DocumentShellProps) {
  const orgSchema = buildOrganizationSchema({
    name: "AEGIS Industrial Safety",
    url: BASE_URL,
    logo: `${BASE_URL}/logo.svg`,
    description: ORG_DESCRIPTIONS[locale],
    telephone: companyInfo.phone,
    email: companyInfo.email,
    address: {
      streetAddress: "Hangzhou Bay Industrial Zone",
      addressLocality: "Hangzhou",
      addressRegion: "Zhejiang",
      postalCode: "310000",
      addressCountry: "CN",
    },
  });

  const websiteSchema = buildWebSiteSchema(
    absoluteLocalizedUrl(locale, "/"),
    "AEGIS Industrial Safety",
    `${absoluteLocalizedUrl(locale, "/products")}?q={search_term_string}`
  );

  const faqSchema = buildFAQSchema(localizedGeneralFaqs[locale]);

  return (
    <html lang={locale}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderJSONLD(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderJSONLD(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: renderJSONLD(faqSchema) }}
        />
      </head>
      <body className="bg-[#F4F5F7] text-[#1C1F24] antialiased">
        <GoogleAnalytics />
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
        <QuickInquiryPopover locale={locale} />
      </body>
    </html>
  );
}
