import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailView from "@/components/pages/ProductDetailView";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { buildProductMetadata } from "@/lib/seo-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return {};
  }
  return buildProductMetadata("en", product.slug);
}

export default async function EnglishProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }
  return <ProductDetailView locale="en" slug={product.slug} />;
}
