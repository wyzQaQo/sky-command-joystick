import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import {
  CONTACT_EMAIL,
  LOCALES,
  LOCALE_LABELS,
  SITE_NAME,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  getLocalizedPath,
  type Locale,
} from "@/lib/site";
import type { Messages } from "@/lib/messages";

interface FooterProps {
  locale: Locale;
  messages: Messages;
}

export default function Footer({ locale, messages }: FooterProps) {
  const homePath = getLocalizedPath(locale, "");

  return (
    <footer className="relative py-16 px-6 border-t border-sky-border/50 bg-sky-deep">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div>
            <Link
              href={homePath}
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white mb-3"
            >
              <img
                src="/logo.svg"
                alt={`${SITE_NAME} industrial joystick brand mark`}
                width={28}
                height={28}
                className="rounded-md"
              />
              <span>
                SKY<span className="gradient-sky">COMMAND</span>
              </span>
            </Link>
            <p className="text-sky-text-muted text-sm leading-relaxed mb-5">
              {messages.footer.tagline}
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
            >
              <span>WhatsApp {WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          {/* Key products */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">
              {messages.footer.productsHeading}
            </h3>
            <ul className="space-y-2.5">
              {PRODUCTS.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={getLocalizedPath(locale, `/products/${p.slug}`)}
                    className="text-sky-text-muted text-sm hover:text-sky-glow transition-colors"
                  >
                    {messages.products[p.slug].shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">
              {messages.footer.contactHeading}
            </h3>
            <ul className="space-y-3 text-sm text-sky-text-muted">
              <li>
                <span className="block text-xs text-sky-glow font-mono">
                  {messages.footer.emailLabel}
                </span>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-white hover:text-sky-glow font-mono transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <span className="block text-xs text-sky-glow font-mono">
                  {messages.footer.whatsappLabel}
                </span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-sky-glow font-mono transition-colors"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <Link
                  href={`${homePath}#rfq`}
                  className="inline-flex items-center gap-1 text-sky-glow hover:text-white transition-colors"
                >
                  {messages.nav.rfq} →
                </Link>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">
              {messages.footer.languagesHeading}
            </h3>
            <ul className="space-y-2.5">
              {LOCALES.map((loc) => (
                <li key={loc}>
                  <Link
                    href={getLocalizedPath(loc, "")}
                    hrefLang={loc}
                    lang={loc}
                    className={`text-sm transition-colors ${
                      loc === locale
                        ? "text-sky-glow font-semibold"
                        : "text-sky-text-muted hover:text-white"
                    }`}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-sky-border/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 text-xs text-sky-text-muted">
          <p>&copy; {new Date().getFullYear()} {messages.footer.copyright}</p>
          <p>{messages.footer.legalNote}</p>
        </div>
      </div>
    </footer>
  );
}
