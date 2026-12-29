import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePageView from "@/components/pages/HomePageView";
import { buildHomeMetadata } from "@/lib/seo-metadata";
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
  return buildHomeMetadata(locale);
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSecondaryLocale(locale)) {
    notFound();
  }
  return <HomePageView locale={locale} />;
}
