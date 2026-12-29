import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/pages/ProductDetailView";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { buildProductMetadata } from "@/lib/seo-metadata";
import { SECONDARY_LOCALES, isSecondaryLocale } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const out: Array<{ locale: string; slug: string }> = [];
  for (const locale of SECONDARY_LOCALES) {
    for (const p of PRODUCTS) {
      out.push({ locale, slug: p.slug });
    }
  }
  return out;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isSecondaryLocale(locale)) {
    return {};
  }
  const product = getProductBySlug(slug);
  if (!product) {
    return {};
  }
  return buildProductMetadata(locale, product.slug);
}

export default async function LocalizedProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isSecondaryLocale(locale)) {
    notFound();
  }
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  return <ProductDetailView locale={locale} slug={product.slug} />;
}
