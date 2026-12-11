export function formatCheckTime(raw: string, locale: string) {
  const stamp = raw.replace(" ", "T");
  const date = new Date(/Z$|[+-]\d{2}:?\d{2}$/i.test(stamp) ? stamp : stamp + "Z");
  return Number.isNaN(date.getTime()) ? raw : new Intl.DateTimeFormat(locale, {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  }).format(date);
}
