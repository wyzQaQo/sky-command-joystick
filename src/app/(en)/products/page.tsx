import type { Metadata } from "next";
import ProductsCatalogView from "@/components/pages/ProductsCatalogView";
import { buildCatalogMetadata } from "@/lib/seo-metadata";

export const metadata: Metadata = buildCatalogMetadata("en");

export default function EnglishProductsPage() {
  return <ProductsCatalogView locale="en" />;
}
