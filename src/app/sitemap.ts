import type { MetadataRoute } from "next";
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  PAGE_ROUTES,
  absoluteLocalizedUrl,
  type PageKey,
} from "@/lib/i18n";
import { products } from "@/data/products";

const LAST_MODIFIED = new Date("2026-12-29T00:00:00.000Z");

const SITEMAP_PAGES: { key: PageKey; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { key: "home", priority: 1.0, changeFrequency: "weekly" },
  { key: "products", priority: 0.9, changeFrequency: "weekly" },
  { key: "resources", priority: 0.8, changeFrequency: "monthly" },
  { key: "about", priority: 0.7, changeFrequency: "monthly" },
  { key: "contact", priority: 0.7, changeFrequency: "monthly" },
  { key: "privacy", priority: 0.3, changeFrequency: "monthly" },
  { key: "terms", priority: 0.3, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const page of SITEMAP_PAGES) {
    const route = PAGE_ROUTES[page.key];
    const languages: Record<string, string> = {};
    for (const loc of SUPPORTED_LOCALES) {
      languages[loc] = absoluteLocalizedUrl(loc, route);
    }
    languages["x-default"] = absoluteLocalizedUrl(DEFAULT_LOCALE, route);

    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: absoluteLocalizedUrl(locale, route),
        lastModified: LAST_MODIFIED,
        changeFrequency: page.changeFrequency,
        priority: locale === DEFAULT_LOCALE ? page.priority : Number((page.priority * 0.95).toFixed(2)),
        alternates: { languages },
      });
    }
  }

  for (const product of products) {
    const route = `/products/${product.id}`;
    const languages: Record<string, string> = {};
    for (const loc of SUPPORTED_LOCALES) {
      languages[loc] = absoluteLocalizedUrl(loc, route);
    }
    languages["x-default"] = absoluteLocalizedUrl(DEFAULT_LOCALE, route);

    const basePriority = product.isBlueOcean ? 0.9 : 0.8;
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: absoluteLocalizedUrl(locale, route),
        lastModified: LAST_MODIFIED,
        changeFrequency: "weekly",
        priority: locale === DEFAULT_LOCALE ? basePriority : Number((basePriority * 0.95).toFixed(2)),
        alternates: { languages },
      });
    }
  }

  return entries;
}
