import Link from "next/link";
import ProductCategories from "@/components/sections/ProductCategories";
import RFQ from "@/components/sections/RFQ";
import Footer from "@/components/sections/Footer";
import { PRODUCTS } from "@/data/products";
import { getMessages } from "@/lib/messages";
import { getAbsoluteUrl, getLocalizedPath, type Locale } from "@/lib/site";

interface ProductsCatalogViewProps {
  locale: Locale;
}

export default function ProductsCatalogView({ locale }: ProductsCatalogViewProps) {
  const messages = getMessages(locale);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: messages.nav.home,
        item: getAbsoluteUrl(locale, ""),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: messages.nav.products,
        item: getAbsoluteUrl(locale, "/products"),
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: messages.portfolio.title,
    itemListElement: PRODUCTS.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: messages.products[p.slug].name,
      url: getAbsoluteUrl(locale, `/products/${p.slug}`),
    })),
  };

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify([breadcrumbJsonLd, itemListJsonLd])}
      </script>
      <main className="flex flex-col pt-24">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <nav aria-label="Breadcrumb" className="text-xs text-sky-text-muted mb-6 flex items-center gap-2">
            <Link href={getLocalizedPath(locale, "")} className="hover:text-sky-glow transition-colors">
              {messages.nav.home}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white">{messages.nav.products}</span>
          </nav>

          <div className="max-w-3xl mb-4">
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              {messages.portfolio.title}
            </h1>
            <p className="text-sky-text-muted text-base sm:text-lg leading-relaxed">
              {messages.portfolio.subtitle}
            </p>
          </div>
        </div>

        <ProductCategories locale={locale} messages={messages} showHeading={false} />
        <RFQ messages={messages} />
        <Footer locale={locale} messages={messages} />
      </main>
    </>
  );
}
