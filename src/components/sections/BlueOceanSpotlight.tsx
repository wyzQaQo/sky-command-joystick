import Link from "next/link";
import { getBlueOceanProducts } from "@/data/products";
import { getLocalizedPath, type Locale } from "@/lib/site";
import type { Messages } from "@/lib/messages";

interface BlueOceanSpotlightProps {
  locale: Locale;
  messages: Messages;
}

/**
 * 蓝海核心专题模块：突出 3 款 0/23 超蓝海高意图工程 SKU
 * （CANopen/SAE J1939 IP67 起重机多轴摇杆与水下 ROV 工业操控杆）
 */
export default function BlueOceanSpotlight({
  locale,
  messages,
}: BlueOceanSpotlightProps) {
  const featured = getBlueOceanProducts();

  return (
    <section id="blue-ocean" className="deferred-section relative py-20 sm:py-28 px-6 border-t border-sky-border/40">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-electric/40 bg-sky-electric/10 text-sky-glow text-xs font-mono uppercase tracking-wider mb-4">
              {messages.blueOceanSection.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {messages.blueOceanSection.title}
            </h2>
            <p className="text-sky-text-muted text-base sm:text-lg mt-3 leading-relaxed">
              {messages.blueOceanSection.subtitle}
            </p>
          </div>
          <Link
            href={getLocalizedPath(locale, "/products")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-sky-border bg-sky-glass hover:border-sky-electric text-sky-cloud text-sm font-semibold shrink-0 transition-colors"
          >
            {messages.blueOceanSection.viewAll}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featured.map((product) => {
            const copy = messages.products[product.slug];
            return (
              <article
                key={product.slug}
                className="product-card-container group flex flex-col rounded-2xl border border-sky-electric/30 bg-gradient-to-b from-sky-mid/70 to-sky-deep overflow-hidden hover:border-sky-glow/70 transition-colors"
              >
                <Link
                  href={getLocalizedPath(locale, `/products/${product.slug}`)}
                  className="relative bg-white p-5 aspect-[4/3] flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={copy.alt}
                    width={640}
                    height={480}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-sky-deep/90 text-sky-glow font-mono text-xs font-semibold">
                    {product.modelCode}
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-sky-electric text-white text-[11px] font-semibold">
                    {messages.blueOceanSection.blueOceanTag}
                  </span>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      <Link
                        href={getLocalizedPath(locale, `/products/${product.slug}`)}
                        className="hover:text-sky-glow transition-colors"
                      >
                        {copy.shortName}
                      </Link>
                    </h3>
                    <p className="text-sm text-sky-text-muted mt-2.5 leading-relaxed">
                      {copy.summary}
                    </p>

                    <dl className="product-card-meta grid grid-cols-1 gap-2 mt-4 pt-4 border-t border-sky-border/50 text-xs">
                      <div className="rounded-lg bg-sky-deep/70 px-3 py-2 border border-sky-border/40">
                        <dt className="text-sky-text-muted">{messages.productDetail.labels.ipRating}</dt>
                        <dd className="text-white font-mono mt-0.5">{product.ipRating}</dd>
                      </div>
                      <div className="rounded-lg bg-sky-deep/70 px-3 py-2 border border-sky-border/40">
                        <dt className="text-sky-text-muted">{messages.productDetail.labels.operatingTemp}</dt>
                        <dd className="text-white font-mono mt-0.5">{product.operatingTemp}</dd>
                      </div>
                    </dl>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {product.protocols.map((proto) => (
                        <span
                          key={proto}
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-sky-border bg-sky-glass text-sky-ice"
                        >
                          {proto}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={getLocalizedPath(locale, `/products/${product.slug}`)}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-sky-electric/15 hover:bg-sky-electric text-sky-cloud hover:text-white border border-sky-electric/40 text-sm font-semibold transition-colors"
                  >
                    {messages.blueOceanSection.viewSpecs}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
