"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LOCALES,
  LOCALE_LABELS,
  LOCALE_SHORT,
  SITE_NAME,
  getLocalizedPath,
  isSecondaryLocale,
  type Locale,
} from "@/lib/site";
import type { Messages } from "@/lib/messages";

interface SiteHeaderProps {
  locale: Locale;
  messages: Messages;
}

/**
 * 从当前路径剥离二级语种前缀，确保切换语言时保留当前产品目录或详情页路由
 */
function stripLocalePrefix(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isSecondaryLocale(segments[0])) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${rest}` : "";
  }
  return pathname === "/" ? "" : pathname;
}

export default function SiteHeader({ locale, messages }: SiteHeaderProps) {
  const pathname = usePathname() || "/";
  const baseEnPath = stripLocalePrefix(pathname);
  const homePath = getLocalizedPath(locale, "");
  const productsPath = getLocalizedPath(locale, "/products");

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-sky-border/60 bg-sky-deep/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          href={homePath}
          className="inline-flex items-center gap-2.5 text-white font-bold tracking-tight text-lg shrink-0"
        >
          <img
            src="/logo.svg"
            alt={`${SITE_NAME} industrial joystick brand mark`}
            width={30}
            height={30}
            className="rounded-md"
          />
          <span>
            SKY<span className="gradient-sky">COMMAND</span>
          </span>
        </Link>

        {/* Primary navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 text-sm text-sky-text-muted">
          <Link href={`${homePath}#blue-ocean`} className="hover:text-sky-glow transition-colors">
            {messages.nav.blueOcean}
          </Link>
          <Link href={productsPath} className="hover:text-sky-glow transition-colors">
            {messages.nav.products}
          </Link>
          <Link href={`${homePath}#industries`} className="hover:text-sky-glow transition-colors">
            {messages.nav.industries}
          </Link>
          <Link href={`${homePath}#specs`} className="hover:text-sky-glow transition-colors">
            {messages.nav.specs}
          </Link>
          <Link href={`${homePath}#rfq`} className="hover:text-sky-glow transition-colors">
            {messages.nav.rfq}
          </Link>
        </nav>

        {/* Right controls: Language switcher + CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <nav
            aria-label={messages.nav.language}
            className="inline-flex items-center rounded-lg border border-sky-border bg-sky-glass p-0.5 text-xs font-mono"
          >
            {LOCALES.map((loc) => {
              const active = loc === locale;
              return (
                <Link
                  key={loc}
                  href={getLocalizedPath(loc, baseEnPath)}
                  hrefLang={loc}
                  lang={loc}
                  title={LOCALE_LABELS[loc]}
                  aria-current={active ? "page" : undefined}
                  className={`px-2 py-1 rounded-md transition-colors ${
                    active
                      ? "bg-sky-electric text-white font-semibold"
                      : "text-sky-text-muted hover:text-white"
                  }`}
                >
                  {LOCALE_SHORT[loc]}
                </Link>
              );
            })}
          </nav>

          <Link
            href={`${homePath}#rfq`}
            className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-lg bg-sky-electric hover:bg-sky-azure text-white text-xs font-semibold transition-colors"
          >
            {messages.nav.rfq}
          </Link>
        </div>
      </div>
    </header>
  );
}
