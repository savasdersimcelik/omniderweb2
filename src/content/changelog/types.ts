import type { Locale } from "@/i18n/routing";

export type LocalizedString = Record<Locale, string>;

export type ChangelogItemKind = "new" | "improved" | "fixed";

export type ChangelogItem = {
  kind: ChangelogItemKind;
  title: LocalizedString;
  body?: LocalizedString;
  /** Optional product area label, e.g. WhatsApp, Inbox */
  platform?: string;
};

export type ChangelogMonthStatus = "published" | "draft";

export type ChangelogMonth = {
  /** `YYYY-MM` — used as URL slug */
  id: string;
  status: ChangelogMonthStatus;
  title: LocalizedString;
  summary: LocalizedString;
  /** Short bullets for the index card */
  highlights: LocalizedString[];
  intro?: LocalizedString;
  items: ChangelogItem[];
  lookingAhead?: LocalizedString;
};

export function pickLocalized(
  value: LocalizedString | undefined,
  locale: Locale,
): string {
  if (!value) return "";
  return value[locale] || value.en || value.tr || "";
}
