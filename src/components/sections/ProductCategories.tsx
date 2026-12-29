"use client";

import { useState } from "react";
import Link from "next/link";
import GradientText from "@/components/react-bits/GradientText";
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
} from "@/data/products";
import { getLocalizedPath, type Locale } from "@/lib/site";
import type { Messages } from "@/lib/messages";

interface ProductCategoriesProps {
  locale: Locale;
  messages: Messages;
  showHeading?: boolean;
}

export default function ProductCategories({
  locale,
  messages,
  showHeading = true,
}: ProductCategoriesProps) {
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProductCategoryId>("all");

  const visibleProducts =
    selectedCategory === "all"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="deferred-section relative py-20 sm:py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {showHeading && (
          <div className="text-center mb-12">
            <GradientText
              colors={["#48CAE4", "#00A8E8", "#0077B6", "#90E0EF"]}
              animationSpeed={4}
              className="text-3xl sm:text-5xl font-bold tracking-tight mb-4"
            >
              {messages.portfolio.title}
            </GradientText>
            <p className="text-sky-text-muted text-base sm:text-lg max-w-3xl mx-auto">
              {messages.portfolio.subtitle}
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={messages.portfolio.title}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
              selectedCategory === "all"
                ? "bg-sky-electric border-sky-glow text-white"
                : "bg-sky-glass border-sky-border text-sky-text-muted hover:text-white hover:border-sky-electric/50"
            }`}
          >
            {messages.portfolio.allCategories} ({PRODUCTS.length})
          </button>
          {PRODUCT_CATEGORIES.map((catId) => {
            const active = selectedCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(catId)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? "bg-sky-electric border-sky-glow text-white"
                    : "bg-sky-glass border-sky-border text-sky-text-muted hover:text-white hover:border-sky-electric/50"
                }`}
              >
                {messages.portfolio.categories[catId]}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleProducts.map((product) => {
            const copy = messages.products[product.slug];
            const detailHref = getLocalizedPath(locale, `/products/${product.slug}`);
            return (
              <article
                key={product.slug}
                className="product-card-container group flex flex-col rounded-2xl border border-sky-border bg-sky-mid/40 hover:border-sky-electric/60 overflow-hidden transition-colors"
              >
                <Link
                  href={detailHref}
                  className="relative bg-white p-4 aspect-[4/3] flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={copy.alt}
                    width={520}
                    height={390}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-sky-deep/90 text-sky-glow font-mono text-[11px] font-semibold">
                    {product.modelCode}
                  </span>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-sky-glow mb-1.5">
                      {messages.portfolio.categories[product.category]}
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">
                      <Link href={detailHref} className="hover:text-sky-glow transition-colors">
                        {copy.shortName}
                      </Link>
                    </h3>
                    <p className="text-xs text-sky-text-muted mt-2 leading-relaxed line-clamp-3">
                      {copy.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-sky-border/40 flex flex-col gap-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-sky-deep text-sky-ice border border-sky-border/50">
                        {product.axes.split(" ")[0]}
                      </span>
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-sky-deep text-sky-ice border border-sky-border/50">
                        {product.ipRating.split(" ")[0]}
                      </span>
                    </div>
                    <Link
                      href={detailHref}
                      className="inline-flex items-center justify-between text-xs font-semibold text-sky-glow hover:text-white transition-colors"
                    >
                      <span>{messages.portfolio.viewDetails}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
