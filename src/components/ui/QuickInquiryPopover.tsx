import Link from "next/link";
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
  getLocalizedPath,
  type Locale,
} from "@/lib/site";
import type { Messages } from "@/lib/messages";

interface QuickInquiryPopoverProps {
  locale: Locale;
  messages: Messages;
}

/**
 * 基于浏览器原生 Popover API (popover="auto") 的右下角悬浮快捷询盘卡，
 * 零 JS 状态负担，支持点击外部自动 light-dismiss 与 Esc 关闭。
 */
export default function QuickInquiryPopover({
  locale,
  messages,
}: QuickInquiryPopoverProps) {
  const popoverId = "skycommand-quick-inquiry";
  const rfqHref = `${getLocalizedPath(locale, "")}#rfq`;

  return (
    <>
      <button
        type="button"
        popoverTarget={popoverId}
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-sky-electric hover:bg-sky-azure text-white text-sm font-semibold shadow-xl shadow-sky-electric/30 border border-sky-glow/40 transition-colors cursor-pointer"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-pulse" aria-hidden="true" />
        <span>{messages.popover.triggerLabel}</span>
      </button>

      <div
        id={popoverId}
        popover="auto"
        className="quick-inquiry-popover"
        role="dialog"
        aria-label={messages.popover.title}
      >
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-sky-glow">
                SkyCommand OEM
              </p>
              <h2 className="text-base font-bold text-white mt-0.5">
                {messages.popover.title}
              </h2>
            </div>
            <button
              type="button"
              popoverTarget={popoverId}
              popoverTargetAction="hide"
              aria-label={messages.popover.closeLabel}
              className="w-8 h-8 rounded-lg border border-sky-border text-sky-text-muted hover:text-white hover:border-sky-glow flex items-center justify-center cursor-pointer"
            >
              ×
            </button>
          </div>

          <p className="text-xs text-sky-text-muted leading-relaxed mb-4">
            {messages.popover.subtitle}
          </p>

          <div className="space-y-2.5">
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=SkyCommand%20Industrial%20Joystick%20RFQ`}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-sky-border bg-sky-glass hover:border-sky-electric/60 text-white text-xs transition-colors"
            >
              <div>
                <div className="text-[11px] text-sky-text-muted">{messages.popover.emailLabel}</div>
                <div className="font-mono text-sky-glow font-semibold">{CONTACT_EMAIL}</div>
              </div>
              <span aria-hidden="true" className="text-sky-glow">→</span>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs transition-colors"
            >
              <div>
                <div className="text-[11px] text-emerald-100">{messages.popover.whatsappLabel}</div>
                <div className="font-mono font-semibold">{WHATSAPP_DISPLAY}</div>
              </div>
              <span aria-hidden="true">→</span>
            </a>

            <Link
              href={rfqHref}
              className="block w-full text-center px-3.5 py-2.5 rounded-xl border border-sky-electric/40 bg-sky-electric/15 hover:bg-sky-electric/25 text-sky-cloud text-xs font-semibold transition-colors"
            >
              {messages.popover.rfqLink}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
