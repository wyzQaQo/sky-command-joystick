"use client";

import GradientText from "@/components/react-bits/GradientText";
import FadeContent from "@/components/react-bits/FadeContent";
import type { Messages } from "@/lib/messages";

interface TechnicalSpecsProps {
  messages: Messages;
}

export default function TechnicalSpecs({ messages }: TechnicalSpecsProps) {
  return (
    <section id="specs" className="deferred-section relative py-20 sm:py-28 px-6 overflow-hidden border-t border-sky-border/40">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full bg-sky-electric/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <FadeContent blur duration={700} className="text-center mb-14">
          <GradientText
            colors={["#48CAE4", "#00A8E8", "#0077B6", "#90E0EF"]}
            animationSpeed={4}
            className="text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            {messages.specs.title}
          </GradientText>
          <p className="text-sky-text-muted text-base sm:text-lg max-w-3xl mx-auto">
            {messages.specs.subtitle}
          </p>
        </FadeContent>

        {/* Verified engineering metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-14">
          {messages.specs.metrics.map((metric, i) => (
            <FadeContent key={metric.label} blur delay={0.07 * i}>
              <div className="text-center p-6 rounded-2xl border border-sky-border bg-sky-mid/40 backdrop-blur-sm h-full flex flex-col justify-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono tracking-tight gradient-sky">
                  {metric.value}
                </div>
                <div className="text-sky-text-muted text-xs sm:text-sm mt-2 leading-snug">
                  {metric.label}
                </div>
              </div>
            </FadeContent>
          ))}
        </div>

        {/* Specs matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {messages.specs.groups.map((group, i) => (
            <FadeContent key={group.category} blur delay={0.08 * i}>
              <div className="h-full p-6 rounded-2xl border border-sky-border bg-gradient-to-br from-sky-glass/50 to-sky-deep/80">
                <h3 className="text-sm font-bold text-sky-glow mb-4 tracking-wider font-mono uppercase">
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sky-text text-sm leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-electric mt-2 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
