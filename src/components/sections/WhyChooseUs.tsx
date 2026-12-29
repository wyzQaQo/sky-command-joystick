"use client";

import GradientText from "@/components/react-bits/GradientText";
import FadeContent from "@/components/react-bits/FadeContent";
import Magnet from "@/components/react-bits/Magnet";
import type { Messages } from "@/lib/messages";

interface WhyChooseUsProps {
  messages: Messages;
}

const SYMBOLS = ["01", "02", "03", "04", "05", "06"];

export default function WhyChooseUs({ messages }: WhyChooseUsProps) {
  return (
    <section className="deferred-section relative py-20 sm:py-28 px-6 bg-sky-deep/60 border-t border-sky-border/40">
      <div className="max-w-7xl mx-auto">
        <FadeContent blur duration={700} className="text-center mb-14">
          <GradientText
            colors={["#48CAE4", "#00A8E8", "#0077B6", "#90E0EF"]}
            animationSpeed={4}
            className="text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            {messages.whyUs.title}
          </GradientText>
          <p className="text-sky-text-muted text-base sm:text-lg max-w-3xl mx-auto">
            {messages.whyUs.subtitle}
          </p>
        </FadeContent>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {messages.whyUs.items.map((adv, i) => (
            <FadeContent key={adv.title} blur delay={0.06 * i}>
              <div className="group h-full p-6 rounded-2xl border border-sky-border bg-gradient-to-br from-sky-glass/40 to-transparent hover:border-sky-electric/50 transition-colors">
                <div className="w-11 h-11 rounded-xl bg-sky-glass border border-sky-border flex items-center justify-center text-xs font-mono font-bold text-sky-glow mb-4">
                  {SYMBOLS[i % SYMBOLS.length]}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                  {adv.title}
                </h3>
                <p className="text-sky-text-muted text-sm leading-relaxed">{adv.desc}</p>
              </div>
            </FadeContent>
          ))}
        </div>

        <FadeContent className="text-center mt-14">
          <Magnet padding={80} magnetStrength={3}>
            <a
              href="#rfq"
              className="inline-flex items-center gap-2 px-8 py-4 bg-sky-electric hover:bg-sky-azure text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-sky-electric/25"
            >
              {messages.whyUs.cta}
              <span aria-hidden="true">→</span>
            </a>
          </Magnet>
        </FadeContent>
      </div>
    </section>
  );
}
