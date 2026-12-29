import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { DEFAULT_LOCALE, LOCALES, getAbsoluteUrl } from "@/lib/site";

function buildSitemapAlternates(enPath: string) {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[loc] = getAbsoluteUrl(loc, enPath);
  }
  languages["x-default"] = getAbsoluteUrl(DEFAULT_LOCALE, enPath);
  return { languages };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-29T00:00:00.000Z");
  const enPaths = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/products", priority: 0.9, changeFrequency: "weekly" as const },
    ...PRODUCTS.map((p) => ({
      path: `/products/${p.slug}`,
      priority: p.isBlueOcean ? 0.9 : 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const item of enPaths) {
    const alternates = buildSitemapAlternates(item.path);
    for (const locale of LOCALES) {
      entries.push({
        url: getAbsoluteUrl(locale, item.path),
        lastModified,
        changeFrequency: item.changeFrequency,
        priority: locale === DEFAULT_LOCALE ? item.priority : Number((item.priority - 0.05).toFixed(2)),
        alternates,
      });
    }
  }

  return entries;
}
