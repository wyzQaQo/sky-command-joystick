import "../../globals.css";
import { notFound } from "next/navigation";
import LocaleRootLayout from "@/components/layout/LocaleRootLayout";
import { SECONDARY_LOCALES, isSecondaryLocale } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return SECONDARY_LOCALES.map((locale) => ({ locale }));
}

export default async function LocalizedRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isSecondaryLocale(locale)) {
    notFound();
  }
  return <LocaleRootLayout locale={locale}>{children}</LocaleRootLayout>;
}
