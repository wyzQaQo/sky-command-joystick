import localFont from "next/font/local";
import SiteHeader from "@/components/layout/SiteHeader";
import QuickInquiryPopover from "@/components/ui/QuickInquiryPopover";
import { getMessages } from "@/lib/messages";
import type { Locale } from "@/lib/site";

const geistSans = localFont({
  src: [
    { path: "../../../public/fonts/geist-latin.woff2", weight: "100 900", style: "normal" },
    { path: "../../../public/fonts/geist-latin-ext.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: [
    { path: "../../../public/fonts/geist-mono-latin.woff2", weight: "100 900", style: "normal" },
    { path: "../../../public/fonts/geist-mono-latin-ext.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-geist-mono",
  display: "swap",
});

interface LocaleRootLayoutProps {
  locale: Locale;
  children: React.ReactNode;
}

/**
 * 多语言根布局外壳：为 en / de / ja / fr 分别输出准确的 <html lang="...">
 */
export default function LocaleRootLayout({ locale, children }: LocaleRootLayoutProps) {
  const messages = getMessages(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="scroll-progress-bar" aria-hidden="true" />
        <SiteHeader locale={locale} messages={messages} />
        {children}
        <QuickInquiryPopover locale={locale} messages={messages} />
      </body>
    </html>
  );
}
