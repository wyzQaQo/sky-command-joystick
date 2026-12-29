import Link from "next/link";
import { notFound } from "next/navigation";
import RFQ from "@/components/sections/RFQ";
import Footer from "@/components/sections/Footer";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { getMessages } from "@/lib/messages";
import {
  CONTACT_EMAIL,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_URL,
  getAbsoluteUrl,
  getLocalizedPath,
  type Locale,
} from "@/lib/site";

interface ProductDetailViewProps {
  locale: Locale;
  slug: string;
}

export default function ProductDetailView({ locale, slug }: ProductDetailViewProps) {
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const messages = getMessages(locale);
  const copy = messages.products[product.slug];
  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  const detailUrl = getAbsoluteUrl(locale, `/products/${product.slug}`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: copy.name,
    sku: product.modelCode,
    mpn: product.modelCode,
    description: copy.description,
    image: `${SITE_URL}${product.image}`,
    url: detailUrl,
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    category: messages.portfolio.categories[product.category],
  };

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
      {
        "@type": "ListItem",
        position: 3,
        name: copy.shortName,
        item: detailUrl,
      },
    ],
  };

  const specRows = [
    { label: messages.productDetail.labels.modelCode, value: product.modelCode },
    { label: messages.productDetail.labels.axes, value: product.axes },
    { label: messages.productDetail.labels.ipRating, value: product.ipRating },
    { label: messages.productDetail.labels.protocols, value: product.protocols.join(" · ") },
    { label: messages.productDetail.labels.supplyVoltage, value: product.supplyVoltage },
    { label: messages.productDetail.labels.operatingTemp, value: product.operatingTemp },
    { label: messages.productDetail.labels.cycleLife, value: product.cycleLife },
    { label: messages.productDetail.labels.connector, value: product.connector },
    { label: messages.productDetail.labels.compliance, value: product.compliance.join(", ") },
  ];

  const cadMailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Datasheet & STEP CAD Request — ${product.modelCode}`
  )}&body=${encodeURIComponent(
    `Hello SkyCommand Engineering,\n\nPlease share the datasheet, STEP 3D CAD model, and CANopen EDS / J1939 DBC documentation for ${product.modelCode} (${copy.shortName}).\n`
  )}`;

  const waHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `Hello SkyCommand, I would like technical specs and pricing for ${product.modelCode} (${copy.shortName}).`
  )}`;

  return (
    <>
      <script type="application/ld+json" suppressHydrationWarning>
        {JSON.stringify([productJsonLd, breadcrumbJsonLd])}
      </script>

      <main className="flex flex-col pt-24">
        <article className="max-w-7xl mx-auto px-6 w-full pb-16">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs text-sky-text-muted mb-8 flex flex-wrap items-center gap-2">
            <Link href={getLocalizedPath(locale, "")} className="hover:text-sky-glow transition-colors">
              {messages.nav.home}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href={getLocalizedPath(locale, "/products")} className="hover:text-sky-glow transition-colors">
              {messages.nav.products}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-mono">{product.modelCode}</span>
          </nav>

          {/* Hero split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
            <div className="lg:col-span-5 rounded-3xl bg-white p-8 border border-sky-border flex items-center justify-center aspect-[4/3]">
              <img
                src={product.image}
                alt={copy.alt}
                width={800}
                height={600}
                fetchPriority="high"
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="px-3 py-1 rounded-full bg-sky-electric/20 border border-sky-glow/40 text-sky-glow font-mono text-xs font-semibold">
                  {product.modelCode}
                </span>
                <span className="px-3 py-1 rounded-full bg-sky-glass border border-sky-border text-sky-ice text-xs">
                  {messages.portfolio.categories[product.category]}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
                {copy.name}
              </h1>

              <p className="text-sky-text-muted text-base leading-relaxed mb-6">
                {copy.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {product.protocols.map((proto) => (
                  <span
                    key={proto}
                    className="px-3 py-1 rounded-lg bg-sky-mid border border-sky-border text-sky-ice text-xs font-mono"
                  >
                    {proto}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={cadMailHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-sky-electric hover:bg-sky-azure text-white text-sm font-semibold transition-colors"
                >
                  {messages.productDetail.requestCadBtn}
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
                >
                  {messages.productDetail.whatsappSpecBtn}
                </a>
              </div>
            </div>
          </div>

          {/* Specification Table */}
          <section className="mb-14 rounded-2xl border border-sky-border bg-sky-mid/35 overflow-hidden">
            <div className="px-6 py-4 border-b border-sky-border bg-sky-mid/60">
              <h2 className="text-lg font-bold text-white">
                {messages.productDetail.specTableTitle}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody>
                  {specRows.map((row) => (
                    <tr key={row.label} className="border-b border-sky-border/40 last:border-b-0">
                      <th className="py-3.5 px-6 text-sky-text-muted font-medium w-1/3 bg-sky-deep/40">
                        {row.label}
                      </th>
                      <td className="py-3.5 px-6 text-white font-mono text-xs sm:text-sm">
                        {row.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Features, Applications, Selection Notes */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
            <section className="rounded-2xl border border-sky-border bg-sky-glass/40 p-6">
              <h2 className="text-base font-bold text-sky-glow font-mono uppercase tracking-wider mb-4">
                {messages.productDetail.keyFeaturesTitle}
              </h2>
              <ul className="space-y-2.5 text-sm text-sky-text leading-relaxed">
                {copy.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-electric mt-2 shrink-0" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-sky-border bg-sky-glass/40 p-6">
              <h2 className="text-base font-bold text-sky-glow font-mono uppercase tracking-wider mb-4">
                {messages.productDetail.applicationsTitle}
              </h2>
              <ul className="space-y-2.5 text-sm text-sky-text leading-relaxed">
                {copy.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-glow mt-2 shrink-0" aria-hidden="true" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-sky-border bg-sky-glass/40 p-6">
              <h2 className="text-base font-bold text-sky-glow font-mono uppercase tracking-wider mb-4">
                {messages.productDetail.selectionNotesTitle}
              </h2>
              <ul className="space-y-2.5 text-sm text-sky-text leading-relaxed">
                {copy.selectionNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Related Models */}
          <section className="pt-8 border-t border-sky-border/40">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                {messages.productDetail.relatedTitle}
              </h2>
              <Link
                href={getLocalizedPath(locale, "/products")}
                className="text-sm text-sky-glow hover:text-white transition-colors"
              >
                {messages.productDetail.backToCatalog} →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((item) => {
                const relCopy = messages.products[item.slug];
                return (
                  <Link
                    key={item.slug}
                    href={getLocalizedPath(locale, `/products/${item.slug}`)}
                    className="product-card-container group rounded-2xl border border-sky-border bg-sky-mid/40 hover:border-sky-electric/60 overflow-hidden flex flex-col transition-colors"
                  >
                    <div className="bg-white p-4 aspect-[4/3] flex items-center justify-center">
                      <img
                        src={item.image}
                        alt={relCopy.alt}
                        width={480}
                        height={360}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-xs font-mono text-sky-glow">{item.modelCode}</div>
                      <h3 className="text-sm font-bold text-white mt-1">{relCopy.shortName}</h3>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </article>

        <RFQ messages={messages} defaultProductCode={product.modelCode} />
        <Footer locale={locale} messages={messages} />
      </main>
    </>
  );
}
