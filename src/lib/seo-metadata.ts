import type { Metadata } from "next";
import { getMessages } from "@/lib/messages";
import { getProductBySlug, type ProductSlug } from "@/data/products";
import {
  LOCALE_OG,
  OG_IMAGE_PATH,
  SITE_NAME,
  SITE_URL,
  buildAlternates,
  getAbsoluteUrl,
  type Locale,
} from "@/lib/site";

/**
 * 构建首页 Metadata（绝对 canonical + 4 语种双向 hreflang + x-default）
 */
export function buildHomeMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  const url = getAbsoluteUrl(locale, "");

  return {
    metadataBase: new URL(SITE_URL),
    title: m.meta.homeTitle,
    description: m.meta.homeDescription,
    alternates: buildAlternates(locale, ""),
    openGraph: {
      title: m.meta.homeTitle,
      description: m.meta.homeDescription,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: LOCALE_OG[locale],
      images: [
        {
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
          width: 1200,
          height: 630,
          alt: m.hero.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.meta.homeTitle,
      description: m.meta.homeDescription,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
  };
}

/**
 * 构建产品目录页 Metadata
 */
export function buildCatalogMetadata(locale: Locale): Metadata {
  const m = getMessages(locale);
  const url = getAbsoluteUrl(locale, "/products");

  return {
    metadataBase: new URL(SITE_URL),
    title: m.meta.catalogTitle,
    description: m.meta.catalogDescription,
    alternates: buildAlternates(locale, "/products"),
    openGraph: {
      title: m.meta.catalogTitle,
      description: m.meta.catalogDescription,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: LOCALE_OG[locale],
      images: [
        {
          url: `${SITE_URL}${OG_IMAGE_PATH}`,
          width: 1200,
          height: 630,
          alt: m.hero.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.meta.catalogTitle,
      description: m.meta.catalogDescription,
      images: [`${SITE_URL}${OG_IMAGE_PATH}`],
    },
  };
}

/**
 * 构建产品详情页 Metadata
 */
export function buildProductMetadata(locale: Locale, slug: ProductSlug): Metadata {
  const m = getMessages(locale);
  const product = getProductBySlug(slug);
  const copy = m.products[slug];
  const enPath = `/products/${slug}`;
  const url = getAbsoluteUrl(locale, enPath);
  const imageUrl = product ? `${SITE_URL}${product.image}` : `${SITE_URL}${OG_IMAGE_PATH}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: copy.seoTitle,
    description: copy.seoDescription,
    alternates: buildAlternates(locale, enPath),
    openGraph: {
      title: copy.seoTitle,
      description: copy.seoDescription,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: LOCALE_OG[locale],
      images: [
        {
          url: imageUrl,
          alt: copy.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.seoTitle,
      description: copy.seoDescription,
      images: [imageUrl],
    },
  };
}
