import { serviceSortRank } from "@/lib/status/service-labels";

export type KumaHeartbeatStatus = 0 | 1 | 2 | 3;

export type KumaHeartbeat = {
  status: KumaHeartbeatStatus;
  time: string;
  msg: string;
  ping: number | null;
};

export type KumaMonitor = {
  id: number;
  name: string;
  type: string;
};

export type KumaGroup = {
  id: number;
  name: string;
  weight: number;
  monitorList: KumaMonitor[];
};

export type KumaIncident = {
  id: number;
  title: string;
  content: string;
  style: string;
  createdDate?: string;
  lastUpdatedDate?: string | null;
  pin?: boolean;
};

export type KumaStatusPagePayload = {
  config: {
    slug: string;
    title: string;
    description: string | null;
    published: boolean;
  };
  incidents: KumaIncident[];
  publicGroupList: KumaGroup[];
  maintenanceList: unknown[];
};

export type KumaHeartbeatPayload = {
  heartbeatList: Record<string, KumaHeartbeat[]>;
  uptimeList: Record<string, number>;
};

export type OverallStatus =
  | "operational"
  | "degraded"
  | "major"
  | "maintenance"
  | "unknown";

export type StatusMonitorView = {
  id: number;
  name: string;
  type: string;
  current: KumaHeartbeatStatus | null;
  ping: number | null;
  uptime24: number | null;
  heartbeats: KumaHeartbeat[];
};

export type StatusGroupView = {
  id: number;
  name: string;
  monitors: StatusMonitorView[];
};

export type StatusPageView = {
  title: string;
  description: string | null;
  slug: string;
  overall: OverallStatus;
  incidents: KumaIncident[];
  groups: StatusGroupView[];
  /** Latest monitor heartbeat timestamp from Kuma (not wall clock). */
  fetchedAt: string | null;
  sourceUrl: string;
};

const DEFAULT_BASE = "https://uptime.omnider.com";
const DEFAULT_SLUG = "omnider";

export function getUptimeKumaConfig() {
  const base = (
    process.env.UPTIME_KUMA_BASE_URL?.trim() || DEFAULT_BASE
  ).replace(/\/$/, "");
  const slug = process.env.UPTIME_KUMA_STATUS_SLUG?.trim() || DEFAULT_SLUG;
  return { base, slug, sourceUrl: `${base}/status/${slug}` };
}

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    next: { revalidate: 60 },
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Uptime Kuma ${res.status} for ${url}`);
  }
  return (await res.json()) as T;
}

function lastHeartbeat(
  list: KumaHeartbeat[] | undefined,
): KumaHeartbeat | null {
  if (!list || list.length === 0) return null;
  return list[list.length - 1] ?? null;
}

function deriveOverall(monitors: StatusMonitorView[]): OverallStatus {
  if (monitors.length === 0) return "unknown";
  const statuses = monitors.map((m) => m.current);
  if (statuses.every((s) => s === null)) return "unknown";
  if (statuses.some((s) => s === 3)) return "maintenance";
  const down = statuses.filter((s) => s === 0).length;
  if (down === 0) return "operational";
  if (down === statuses.filter((s) => s !== null).length) return "major";
  return "degraded";
}

export async function getStatusPageView(): Promise<StatusPageView> {
  const { base, slug, sourceUrl } = getUptimeKumaConfig();
  const [page, heartbeats] = await Promise.all([
    fetchJson<KumaStatusPagePayload>(`${base}/api/status-page/${slug}`),
    fetchJson<KumaHeartbeatPayload>(
      `${base}/api/status-page/heartbeat/${slug}`,
    ),
  ]);

  const groups: StatusGroupView[] = [...(page.publicGroupList ?? [])]
    .sort((a, b) => a.weight - b.weight)
    .map((group) => ({
      id: group.id,
      name: group.name,
      monitors: (group.monitorList ?? [])
        .map((monitor) => {
          const key = String(monitor.id);
          const list = heartbeats.heartbeatList?.[key] ?? [];
          const last = lastHeartbeat(list);
          const uptime24 = heartbeats.uptimeList?.[`${key}_24`] ?? null;
          return {
            id: monitor.id,
            name: monitor.name,
            type: monitor.type,
            current: last?.status ?? null,
            ping: last?.ping ?? null,
            uptime24,
            heartbeats: list.slice(-90),
          };
        })
        .sort(
          (a, b) =>
            serviceSortRank(a.name) - serviceSortRank(b.name) ||
            a.name.localeCompare(b.name),
        ),
    }));

  const allMonitors = groups.flatMap((g) => g.monitors);
  const latestBeat = allMonitors
    .map((m) => m.heartbeats.at(-1)?.time)
    .filter((time): time is string => Boolean(time))
    .sort()
    .at(-1);

  return {
    title: page.config.title || "Omnider Status",
    description: page.config.description,
    slug: page.config.slug,
    overall: deriveOverall(allMonitors),
    incidents: page.incidents ?? [],
    groups,
    fetchedAt: latestBeat ?? null,
    sourceUrl,
  };
}

export function formatUptimePercent(value: number | null): string {
  if (value == null || Number.isNaN(value)) return "—";
  return `${(value * 100).toFixed(value >= 0.9999 ? 2 : 2)}%`;
}
