import type { Metadata } from "next";

export const SUPPORTED_LOCALES = ["en", "de", "fr", "nl"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const NON_DEFAULT_LOCALES = ["de", "fr", "nl"] as const;
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const BASE_URL = "https://100guards.com";
export const OG_IMAGE_URL = `${BASE_URL}/images/og-100guards.jpg`;

export const LOCALE_LABELS: Record<Locale, { code: string; nativeName: string; ogLocale: string }> = {
  en: { code: "EN", nativeName: "English", ogLocale: "en_US" },
  de: { code: "DE", nativeName: "Deutsch", ogLocale: "de_DE" },
  fr: { code: "FR", nativeName: "Français", ogLocale: "fr_FR" },
  nl: { code: "NL", nativeName: "Nederlands", ogLocale: "nl_NL" },
};

export function isSupportedLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return (NON_DEFAULT_LOCALES as readonly string[]).includes(value);
}

/**
 * Normalize an internal path (e.g. "/", "/products", "/products/amr-corridor-flexible-barrier")
 * into its locale-prefixed URL path while keeping English at root.
 */
export function localizedPath(locale: Locale, path: string): string {
  const [rawPath, hash] = path.split("#");
  const [cleanPathname, query] = rawPath.split("?");
  const normalized = cleanPathname === "" || cleanPathname === "/" ? "/" : cleanPathname.replace(/\/$/, "");

  const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
  const fullPath = normalized === "/" ? prefix || "/" : `${prefix}${normalized}`;
  const withQuery = query ? `${fullPath}?${query}` : fullPath;
  return hash ? `${withQuery}#${hash}` : withQuery;
}

/**
 * Build an absolute HTTPS URL for canonical / hreflang / sitemap outputs.
 */
export function absoluteLocalizedUrl(locale: Locale, path: string): string {
  const normalized = path === "" || path === "/" ? "/" : path.replace(/\/$/, "");
  if (locale === DEFAULT_LOCALE) {
    return normalized === "/" ? BASE_URL : `${BASE_URL}${normalized}`;
  }
  return normalized === "/" ? `${BASE_URL}/${locale}` : `${BASE_URL}/${locale}${normalized}`;
}

/**
 * Strip a leading non-default locale segment from a browser pathname so the
 * language switcher preserves the current route across EN/DE/FR/NL.
 */
export function stripLocaleFromPathname(pathname: string): string {
  const clean = pathname || "/";
  for (const loc of NON_DEFAULT_LOCALES) {
    if (clean === `/${loc}`) return "/";
    if (clean.startsWith(`/${loc}/`)) return clean.slice(loc.length + 1);
  }
  return clean;
}

export function buildAlternates(locale: Locale, path: string): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = absoluteLocalizedUrl(loc, path);
  }
  languages["x-default"] = absoluteLocalizedUrl(DEFAULT_LOCALE, path);

  return {
    canonical: absoluteLocalizedUrl(locale, path),
    languages,
  };
}

export type PageKey = "home" | "products" | "about" | "contact" | "resources" | "privacy" | "terms";

export const PAGE_ROUTES: Record<PageKey, string> = {
  home: "/",
  products: "/products",
  about: "/about",
  contact: "/contact",
  resources: "/resources",
  privacy: "/privacy",
  terms: "/terms",
};

interface SeoEntry {
  title: string;
  description: string;
  ogAlt: string;
}

/**
 * Market-compliant page titles and descriptions strictly sized to
 * everyinfra/seo-skills markets.json thresholds:
 *  - en: title <= 60 chars, description 77-155 chars
 *  - de: title 55-65 chars, description 75-150 chars (formal Sie)
 *  - fr: title <= 60 chars, description 77-155 chars (formal vous)
 *  - nl: title <= 60 chars, description 77-155 chars (consistent je)
 */
export const PAGE_SEO: Record<Locale, Record<PageKey, SeoEntry>> = {
  en: {
    home: {
      title: "AEGIS | Rack Protectors, AMR Polymer Barriers & Bollards",
      description:
        "Steel rack protectors, AMR/AGV memory-polymer guardrails, modular barriers, and safety bollards for global warehouses. PAS 13 referenced, bolt-on install.",
      ogAlt: "AEGIS industrial warehouse safety guardrail and rack protection system",
    },
    products: {
      title: "Warehouse Rack Protectors, AMR Barriers & Bollards | AEGIS",
      description:
        "Compare Q345 steel rack column guards, AMR/AGV memory-polymer barriers (9.2-16.4 kJ), modular barriers, and HDPE bollards with PAS 13 engineering specs.",
      ogAlt: "AEGIS warehouse collision protection product catalog",
    },
    about: {
      title: "About AEGIS | Industrial Warehouse Safety Manufacturer",
      description:
        "Learn how AEGIS engineers steel rack guards, memory-polymer AMR/AGV barriers, and flexible safety bollards for global distribution and cold-chain hubs.",
      ogAlt: "AEGIS warehouse safety engineering and fabrication overview",
    },
    contact: {
      title: "Request a Warehouse Safety Quote | AEGIS Industrial Safety",
      description:
        "Request engineering quotes, CAD layout reviews, and anchor specs for rack protectors, AMR/AGV polymer barriers, and safety bollards within 24 hours.",
      ogAlt: "Contact AEGIS Industrial Safety for warehouse protection RFQ",
    },
    resources: {
      title: "Warehouse Safety & PAS 13 AMR Barrier Guides | AEGIS",
      description:
        "Engineering guides covering OSHA 1910.176 rack protection, BSI PAS 13 impact energy ratings, and AMR/AGV corridor segregation for warehouse operations.",
      ogAlt: "Warehouse safety compliance and PAS 13 engineering resources",
    },
    privacy: {
      title: "Privacy Policy | AEGIS Industrial Safety (100guards.com)",
      description:
        "How AEGIS Industrial Safety handles RFQ inquiries, business contacts, and analytics on 100guards.com in line with international privacy practices.",
      ogAlt: "AEGIS Industrial Safety privacy policy",
    },
    terms: {
      title: "Terms of Service & Legal Notice | AEGIS Industrial Safety",
      description:
        "Commercial quotation terms, technical specification disclaimers, and international supplier notice for AEGIS Industrial Safety on 100guards.com.",
      ogAlt: "AEGIS Industrial Safety terms of service and legal notice",
    },
  },
  de: {
    home: {
      title: "AEGIS Rammschutz: Regalschutz, AMR-Barrieren & Poller",
      description:
        "Regalanfahrschutz aus Q345-Stahl, flexible AMR/AGV-Polymer-Rammschutzgeländer und Poller für Lagerhallen. Nach PAS 13 ausgelegt, schnelle Montage.",
      ogAlt: "AEGIS Rammschutzgeländer und Regalanfahrschutz für Lagerhallen",
    },
    products: {
      title: "Regalanfahrschutz, AMR-Polymerbarrieren & Poller | AEGIS",
      description:
        "Vergleichen Sie Stahl-Regalschutz, AMR/AGV-Polymer-Rammschutz (9,2–16,4 kJ), modulare Schutzgeländer und HDPE-Poller inkl. Ankerdaten nach PAS 13.",
      ogAlt: "AEGIS Produktkatalog für industriellen Lager-Rammschutz",
    },
    about: {
      title: "Über AEGIS: Hersteller für industriellen Lager-Rammschutz",
      description:
        "Erfahren Sie, wie AEGIS Regalanfahrschutz, AMR/AGV-Polymerbarrieren und Poller für Logistikzentren und Tiefkühllager konstruiert und weltweit liefert.",
      ogAlt: "AEGIS Fertigung und Engineering für industriellen Rammschutz",
    },
    contact: {
      title: "Angebot für Lager-Rammschutz & AMR-Barrieren anfordern",
      description:
        "Fordern Sie Ihr technisches Angebot inkl. CAD-Prüfung und Dübelspezifikation für Regalanfahrschutz, AMR-Geländer und Poller innerhalb von 24 Std. an.",
      ogAlt: "Kontakt zu AEGIS Industrial Safety für Rammschutz-Anfragen",
    },
    resources: {
      title: "Leitfaden Lager-Rammschutz, PAS 13 & AMR-Fahrwegschutz",
      description:
        "Praxisleitfaden zu Regalanfahrschutz, BSI PAS 13 Aufprallenergie in kJ und sicherer Trennung von AMR/AGV-Fahrwegen und Fußgängerbereichen im Lager.",
      ogAlt: "Technischer Leitfaden für Lager-Rammschutz und PAS 13",
    },
    privacy: {
      title: "Datenschutzhinweise | AEGIS Industrial Safety 100guards",
      description:
        "Informationen zur Verarbeitung von Angebotsanfragen, Kontaktdaten und Website-Statistiken auf 100guards.com durch AEGIS Industrial Safety.",
      ogAlt: "Datenschutzhinweise von AEGIS Industrial Safety",
    },
    terms: {
      title: "Impressum, Anbieterkennzeichnung & AGB | AEGIS Safety",
      description:
        "Anbieterkennzeichnung nach § 5 DDG, Hinweise zu technischen Spezifikationen und B2B-Angebotsbedingungen für 100guards.com von AEGIS Safety.",
      ogAlt: "Impressum und Geschäftsbedingungen von AEGIS Industrial Safety",
    },
  },
  fr: {
    home: {
      title: "AEGIS | Protection Rayonnage, Barrières AMR & Potelets",
      description:
        "Sabots de rayonnage acier, barrières flexibles polymère pour couloirs AMR/AGV et potelets de sécurité pour entrepôts. Référence PAS 13, pose boulonnée.",
      ogAlt: "Barrières de sécurité industrielle et protection de rayonnage AEGIS",
    },
    products: {
      title: "Protections Rayonnage, Barrières AMR & Potelets | AEGIS",
      description:
        "Comparez sabots acier Q345, barrières polymère AMR/AGV (9,2 à 16,4 kJ), garde-corps modulaires et potelets PEHD avec ancrages et repères PAS 13.",
      ogAlt: "Catalogue AEGIS de protections antichoc pour entrepôts",
    },
    about: {
      title: "À Propos d'AEGIS | Fabricant Protection Entrepôt",
      description:
        "Découvrez comment AEGIS conçoit des protections de rayonnage, barrières polymère AMR/AGV et potelets industriels pour hubs logistiques et entrepôts.",
      ogAlt: "Ingénierie et fabrication AEGIS pour la sécurité en entrepôt",
    },
    contact: {
      title: "Devis Protection Entrepôt & Barrières AMR | AEGIS",
      description:
        "Demandez un devis technique, une étude CAO et les fiches d'ancrage pour protections de racks, barrières polymère AMR/AGV et potelets sous 24 heures.",
      ogAlt: "Contacter AEGIS Industrial Safety pour un devis entrepôt",
    },
    resources: {
      title: "Guides Sécurité Entrepôt, PAS 13 & Couloirs AMR | AEGIS",
      description:
        "Repères d'ingénierie sur la protection des rayonnages, l'énergie d'impact BSI PAS 13 (kJ) et la séparation des couloirs AMR/AGV et zones piétonnes.",
      ogAlt: "Ressources techniques sécurité entrepôt et norme PAS 13",
    },
    privacy: {
      title: "Politique de Confidentialité | AEGIS 100guards.com",
      description:
        "Comment AEGIS Industrial Safety traite vos demandes de devis, coordonnées professionnelles et mesures d'audience sur le site 100guards.com.",
      ogAlt: "Politique de confidentialité AEGIS Industrial Safety",
    },
    terms: {
      title: "Mentions Légales & Conditions B2B | AEGIS Safety",
      description:
        "Mentions fournisseur, conditions générales de devis B2B et portée des spécifications techniques publiées sur 100guards.com par AEGIS Safety.",
      ogAlt: "Mentions légales et conditions B2B AEGIS Industrial Safety",
    },
  },
  nl: {
    home: {
      title: "AEGIS | Stellingbescherming, AMR-Barrières & Aanrijdpalen",
      description:
        "Stalen stellingbescherming, flexibele AMR/AGV polymeer aanrijdbeveiliging en veiligheidspalen voor magazijnen. PAS 13-richtlijn, snelle vloermontage.",
      ogAlt: "AEGIS magazijn aanrijdbeveiliging en stellingbescherming",
    },
    products: {
      title: "Stellingbescherming, AMR-Barrières & Palen | AEGIS",
      description:
        "Vergelijk Q345 stalen stijlbeschermers, AMR/AGV polymeer barrières (9,2–16,4 kJ), modulaire hekken en HDPE-palen met ankerdata en PAS 13-referenties.",
      ogAlt: "AEGIS productcatalogus voor magazijn aanrijdbeveiliging",
    },
    about: {
      title: "Over AEGIS | Fabrikant Magazijn Aanrijdbeveiliging",
      description:
        "Lees hoe AEGIS stellingbescherming, flexibele AMR/AGV polymeer barrières en aanrijdpalen ontwikkelt voor distributiecentra en koelhuizen wereldwijd.",
      ogAlt: "AEGIS engineering en productie voor magazijnveiligheid",
    },
    contact: {
      title: "Offerte Magazijn Aanrijdbeveiliging Aanvragen | AEGIS",
      description:
        "Vraag binnen 24 uur een technische offerte, CAD-advies en ankerspecificaties aan voor stellingbescherming, AMR/AGV-barrières en veiligheidspalen.",
      ogAlt: "Contact met AEGIS Industrial Safety voor magazijn offertes",
    },
    resources: {
      title: "Magazijnveiligheid, PAS 13 & AMR-Rijpad Gids | AEGIS",
      description:
        "Praktische richtlijnen voor stellingbescherming, BSI PAS 13 impactenergie in kJ en veilige scheiding van AMR/AGV-rijpaden en looproutes in magazijnen.",
      ogAlt: "Technische kennisbank magazijnveiligheid en PAS 13",
    },
    privacy: {
      title: "Privacyverklaring | AEGIS Industrial Safety 100guards",
      description:
        "Hoe AEGIS Industrial Safety omgaat met offerte-aanvragen, zakelijke contactgegevens en website-analyse op 100guards.com voor internationale klanten.",
      ogAlt: "Privacyverklaring van AEGIS Industrial Safety",
    },
    terms: {
      title: "Voorwaarden & Leveranciersgegevens | AEGIS Safety",
      description:
        "Zakelijke offertevoorwaarden, technische specificatiedisclaimer en leveranciersinformatie van AEGIS Industrial Safety op 100guards.com.",
      ogAlt: "Voorwaarden en leveranciersgegevens AEGIS Industrial Safety",
    },
  },
};

export function buildPageMetadata(locale: Locale, page: PageKey): Metadata {
  const path = PAGE_ROUTES[page];
  const entry = PAGE_SEO[locale][page];
  const canonicalUrl = absoluteLocalizedUrl(locale, path);

  return {
    title: entry.title,
    description: entry.description,
    alternates: buildAlternates(locale, path),
    openGraph: {
      title: entry.title,
      description: entry.description,
      url: canonicalUrl,
      siteName: "AEGIS Industrial Safety",
      locale: LOCALE_LABELS[locale].ogLocale,
      type: "website",
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: entry.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: [OG_IMAGE_URL],
    },
  };
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return `${(lastSpace > maxLen * 0.65 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

export function buildProductMetadata(
  locale: Locale,
  slug: string,
  name: string,
  description: string,
  imagePath: string,
  imageAlt: string
): Metadata {
  const path = `/products/${slug}`;
  const titleMax = locale === "de" ? 65 : 60;
  const descMax = locale === "de" ? 150 : 155;
  const brandSuffix = " | AEGIS";
  const shortName = truncateText(name, titleMax - brandSuffix.length);
  const title = `${shortName}${brandSuffix}`;
  const desc = truncateText(description, descMax);
  const canonicalUrl = absoluteLocalizedUrl(locale, path);
  const absImg = `${BASE_URL}${imagePath}`;

  return {
    title,
    description: desc,
    alternates: buildAlternates(locale, path),
    openGraph: {
      title,
      description: desc,
      url: canonicalUrl,
      siteName: "AEGIS Industrial Safety",
      locale: LOCALE_LABELS[locale].ogLocale,
      type: "website",
      images: [
        {
          url: absImg,
          width: 1200,
          height: 800,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: [absImg],
    },
  };
}
