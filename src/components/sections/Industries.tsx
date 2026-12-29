"use client";

import GradientText from "@/components/react-bits/GradientText";
import FadeContent from "@/components/react-bits/FadeContent";
import type { Messages } from "@/lib/messages";

interface IndustriesProps {
  messages: Messages;
}

const ICONS = [
  (
    <svg key="crane" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="5" />
    </svg>
  ),
  (
    <svg key="rov" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 20c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <rect x="4" y="8" width="16" height="7" rx="3" />
      <circle cx="9" cy="11.5" r="1.5" />
      <circle cx="15" cy="11.5" r="1.5" />
    </svg>
  ),
  (
    <svg key="mining" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 10l-5 5-5-5" />
      <path d="M12 3v12" />
      <rect x="3" y="15" width="18" height="6" rx="2" />
    </svg>
  ),
  (
    <svg key="agri" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  (
    <svg key="uav" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  (
    <svg key="agv" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <circle cx="8" cy="18" r="2" />
      <circle cx="16" cy="18" r="2" />
    </svg>
  ),
];

export default function Industries({ messages }: IndustriesProps) {
  return (
    <section id="industries" className="deferred-section relative py-20 sm:py-28 px-6 bg-sky-deep/70 border-t border-sky-border/40">
      <div className="relative max-w-7xl mx-auto">
        <FadeContent blur duration={700} className="text-center mb-14">
          <GradientText
            colors={["#48CAE4", "#00A8E8", "#0077B6", "#90E0EF"]}
            animationSpeed={4}
            className="text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            {messages.industries.title}
          </GradientText>
          <p className="text-sky-text-muted text-base sm:text-lg max-w-3xl mx-auto">
            {messages.industries.subtitle}
          </p>
        </FadeContent>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {messages.industries.items.map((industry, i) => (
            <FadeContent key={industry.title} blur delay={0.06 * i}>
              <div className="group relative h-full p-6 rounded-2xl border border-sky-border bg-sky-glass/40 backdrop-blur-sm hover:border-sky-electric/50 transition-colors">
                <div className="text-sky-glow mb-4 group-hover:text-sky-electric transition-colors">
                  {ICONS[i % ICONS.length]}
                </div>
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                  {industry.title}
                </h3>
                <p className="text-sky-text-muted text-sm leading-relaxed">
                  {industry.desc}
                </p>
              </div>
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  );
}
