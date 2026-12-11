/** Maps Kuma monitor names to i18n keys under StatusPage.services.* */
const SERVICE_KEYS: Record<string, string> = {
  "omnider.com": "web",
  "app.omnider.com": "app",
  "api.omnider.com": "api",
  "rest.omnider.com": "rest",
  "partner.omnider.com": "partner",
  "api.partner.omnider.com": "partnerApi",
  "coolify.omnider.com": "coolify",
  "uptime.omnider.com": "uptime",
  // Kuma monitor names (worker-* preferred; short aliases kept)
  "worker-realtime": "realtime",
  realtime: "realtime",
  "worker-campaign": "campaign",
  campaign: "campaign",
  "worker-ai": "ai",
  ai: "ai",
  "worker-sync": "sync",
  sync: "sync",
  "worker-integrations": "integrations",
  integrations: "integrations",
  "worker-data": "data",
  data: "data",
  "worker-utility": "utility",
  utility: "utility",
  "worker-cron": "cron",
  cron: "cron",
};

/** Public display order: product surface → workers → infra */
const SERVICE_ORDER: Record<string, number> = {
  web: 10,
  app: 20,
  api: 30,
  rest: 40,
  realtime: 50,
  campaign: 60,
  ai: 70,
  sync: 80,
  integrations: 90,
  data: 100,
  utility: 110,
  cron: 120,
  partner: 200,
  partnerApi: 210,
  coolify: 220,
  uptime: 230,
};

export function serviceLabelKey(monitorName: string): string | null {
  const trimmed = monitorName.trim();
  return SERVICE_KEYS[trimmed] ?? SERVICE_KEYS[trimmed.toLowerCase()] ?? null;
}

export function serviceSortRank(monitorName: string): number {
  const key = serviceLabelKey(monitorName);
  if (!key) return 1000;
  return SERVICE_ORDER[key] ?? 900;
}
