"use client";

import Link from "next/link";
import SoftAurora from "@/components/react-bits/SoftAurora";
import BlurText from "@/components/react-bits/BlurText";
import Magnet from "@/components/react-bits/Magnet";
import { getLocalizedPath, type Locale } from "@/lib/site";
import type { Messages } from "@/lib/messages";

interface HeroProps {
  locale: Locale;
  messages: Messages;
}

export default function Hero({ locale, messages }: HeroProps) {
  const productsHref = getLocalizedPath(locale, "/products");

  return (
    <section className="relative min-h-[96dvh] w-full overflow-hidden flex items-center justify-center pt-24 pb-16">
      {/* Aurora background */}
      <div className="absolute inset-0 z-0">
        <SoftAurora
          color1="#0077B6"
          color2="#48CAE4"
          speed={0.35}
          brightness={0.7}
          noiseFrequency={2.8}
          noiseAmplitude={1.0}
          bandHeight={0.42}
          bandSpread={1.2}
          octaveDecay={0.12}
          mouseInfluence={0.25}
        />
      </div>

      {/* Dark overlay gradient */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-sky-deep/50 via-sky-deep/55 to-sky-deep" />

      {/* Grid lines pattern for cockpit feel */}
      <div
        className="absolute inset-0 z-[1] opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(72,202,228,0.35) 1px, transparent 1px),
            linear-gradient(90deg, rgba(72,202,228,0.35) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-sky-border bg-sky-glass backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-sky-electric animate-pulse" aria-hidden="true" />
            <span className="text-xs tracking-[0.16em] uppercase text-sky-glow font-mono">
              {messages.hero.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.04] text-white mb-6">
            <BlurText
              text={messages.hero.titleTop}
              delay={50}
              animateBy="words"
              direction="top"
              stepDuration={0.28}
              className="justify-center lg:justify-start text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight"
            />
            <span className="block mt-2 gradient-sky">
              {messages.hero.titleBottom}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-sky-text-muted max-w-2xl mx-auto lg:mx-0 mb-9 leading-relaxed">
            {messages.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Magnet padding={60} magnetStrength={3}>
              <a
                href="#rfq"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-sky-electric hover:bg-sky-azure text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-sky-electric/25"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                {messages.hero.ctaQuote}
              </a>
            </Magnet>
            <Magnet padding={60} magnetStrength={3}>
              <Link
                href={productsHref}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-sky-border bg-sky-glass backdrop-blur-sm text-sky-cloud font-semibold rounded-xl transition-all duration-300 hover:border-sky-electric/50"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
                {messages.hero.ctaCatalog}
              </Link>
            </Magnet>
          </div>
        </div>

        {/* Visual showcase card with real industrial hardware photo */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-sky-border bg-sky-mid/50 backdrop-blur-md p-4 shadow-2xl shadow-black/40">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-sky-deep">
              <img
                src="/images/og-skycommand.jpg"
                alt={messages.hero.heroImageAlt}
                width={960}
                height={720}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-sky-deep/95 via-sky-deep/50 to-transparent p-4">
                <div className="flex flex-wrap gap-2">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-sky-electric/20 border border-sky-glow/40 text-sky-ice">
                    CANopen CiA 401
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-sky-electric/20 border border-sky-glow/40 text-sky-ice">
                    SAE J1939
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-sky-electric/20 border border-sky-glow/40 text-sky-ice">
                    IP67 / IP68
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2.5 mt-3">
              {(["sc-j70-can-crane", "sc-rov90-subsea", "sc-j55-j1939-armrest"] as const).map((slug) => {
                const copy = messages.products[slug];
                return (
                  <Link
                    key={slug}
                    href={getLocalizedPath(locale, `/products/${slug}`)}
                    className="group rounded-xl border border-sky-border/80 bg-white/95 overflow-hidden flex flex-col items-center text-center hover:border-sky-electric transition-colors"
                  >
                    <img
                      src={`/images/${slug}.webp`}
                      alt={copy.alt}
                      width={160}
                      height={120}
                      className="aspect-[4/3] w-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="py-1.5 px-1 text-[11px] font-mono font-semibold text-sky-deep line-clamp-1">
                      {slug === "sc-j70-can-crane"
                        ? "SC-J70-CAN"
                        : slug === "sc-rov90-subsea"
                        ? "SC-ROV90-3D"
                        : "SC-J55-J1939"}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
