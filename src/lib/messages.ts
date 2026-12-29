import en from "@/messages/en.json";
import de from "@/messages/de.json";
import ja from "@/messages/ja.json";
import fr from "@/messages/fr.json";
import type { Locale } from "@/lib/site";

export type Messages = typeof en;

const MESSAGES_MAP: Record<Locale, Messages> = {
  en,
  de,
  ja,
  fr,
};

/**
 * 根据语种静态获取完整本地化词条，兼容 SSG / standalone / edge 运行时
 */
export function getMessages(locale: Locale): Messages {
  return MESSAGES_MAP[locale] ?? en;
}
