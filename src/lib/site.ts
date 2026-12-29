import type { Metadata } from "next";

/**
 * 站点基础配置与多语言 SEO/Hreflang 工具函数
 */
export const SITE_DOMAIN = "100joystick.com";
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const SITE_NAME = "SkyCommand";
export const CONTACT_EMAIL = `sales@${SITE_DOMAIN}`;
export const WHATSAPP_DISPLAY = "+1 (786) 408-2951";
export const WHATSAPP_URL = "https://wa.me/17864082951";
export const OG_IMAGE_PATH = "/images/og-skycommand.jpg";

export const LOCALES = ["en", "de", "ja", "fr"] as const;
export type Locale = (typeof LOCALES)[number];

export const SECONDARY_LOCALES = ["de", "ja", "fr"] as const;
export type SecondaryLocale = (typeof SECONDARY_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  ja: "日本語",
  fr: "Français",
};

export const LOCALE_SHORT: Record<Locale, string> = {
  en: "EN",
  de: "DE",
  ja: "JA",
  fr: "FR",
};

export const LOCALE_OG: Record<Locale, string> = {
  en: "en_US",
  de: "de_DE",
  ja: "ja_JP",
  fr: "fr_FR",
};

/**
 * 校验是否为受支持的非默认二级语种（严禁 zh）
 */
export function isSecondaryLocale(value: string): value is SecondaryLocale {
  return (SECONDARY_LOCALES as readonly string[]).includes(value);
}

/**
 * 校验是否为受支持的全部语种之一
 */
export function isValidLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/**
 * 生成指定语种对应的站内路径（保留英文根路由不变）
 * @param locale 目标语种
 * @param enPath 英文基准路径，例如 ""、"/products"、"/products/sc-j70-can-crane"
 */
export function getLocalizedPath(locale: Locale, enPath = ""): string {
  const normalized = enPath === "/" ? "" : enPath;
  if (locale === DEFAULT_LOCALE) {
    return normalized || "/";
  }
  return `/${locale}${normalized}`;
}

/**
 * 生成绝对 HTTPS URL
 */
export function getAbsoluteUrl(locale: Locale, enPath = ""): string {
  const path = getLocalizedPath(locale, enPath);
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * 构建符合 everyinfra/seo-skills 规范的双向 hreflang + x-default + 自引用 canonical
 */
export function buildAlternates(
  locale: Locale,
  enPath = ""
): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const loc of LOCALES) {
    languages[loc] = getAbsoluteUrl(loc, enPath);
  }
  languages["x-default"] = getAbsoluteUrl(DEFAULT_LOCALE, enPath);

  return {
    canonical: getAbsoluteUrl(locale, enPath),
    languages,
  };
}
