import type { Messages } from "@/lib/messages";

interface EngineeringFaqProps {
  messages: Messages;
}

/**
 * 基于原生 <details> + interpolate-size: allow-keywords 平滑展开的工程选型问答区
 */
export default function EngineeringFaq({ messages }: EngineeringFaqProps) {
  return (
    <section id="faq" className="deferred-section relative py-20 sm:py-24 px-6 border-t border-sky-border/40 bg-sky-deep/80">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            {messages.faq.title}
          </h2>
          <p className="text-sky-text-muted text-base sm:text-lg">
            {messages.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {messages.faq.items.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="faq-details group rounded-2xl border border-sky-border bg-sky-mid/35 overflow-hidden open:border-sky-electric/50 transition-colors"
            >
              <summary className="list-none flex items-center justify-between gap-4 px-6 py-5 cursor-pointer text-white font-semibold text-sm sm:text-base select-none">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 w-7 h-7 rounded-full border border-sky-border flex items-center justify-center text-sky-glow group-open:rotate-45 transition-transform"
                >
                  +
                </span>
              </summary>
              <div className="px-6 pb-5 pt-0 text-sm text-sky-text-muted leading-relaxed border-t border-sky-border/30">
                <p className="pt-4">{item.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
