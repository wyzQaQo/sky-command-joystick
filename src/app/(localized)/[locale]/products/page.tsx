import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductsCatalogView from "@/components/pages/ProductsCatalogView";
import { buildCatalogMetadata } from "@/lib/seo-metadata";
import { isSecondaryLocale } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSecondaryLocale(locale)) {
    return {};
  }
  return buildCatalogMetadata(locale);
}

export default async function LocalizedProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSecondaryLocale(locale)) {
    notFound();
  }
  return <ProductsCatalogView locale={locale} />;
}
