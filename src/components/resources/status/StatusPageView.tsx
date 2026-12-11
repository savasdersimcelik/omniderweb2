import {
  AlertTriangle,
  Info,
  Megaphone,
  RefreshCw,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/reui/badge";
import { MonitorRow } from "./MonitorRow";
import { HeartbeatBars } from "@/components/resources/status/HeartbeatBars";
import { StatusOverallBanner } from "@/components/resources/status/StatusOverallBanner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { serviceLabelKey } from "@/lib/status/service-labels";
import {
  formatUptimePercent,
  type StatusPageView as StatusData,
} from "@/lib/status/uptime-kuma";

type Props = {
  data: StatusData | null;
  error?: boolean;
};

type LightBadge =
  | "success-light"
  | "warning-light"
  | "destructive-light"
  | "info-light"
  | "secondary";

type IncidentTone = "danger" | "warning" | "info" | "primary" | "default";

function monitorBadgeVariant(status: number | null): LightBadge {
  switch (status) {
    case 1:
      return "success-light";
    case 0:
      return "destructive-light";
    case 2:
      return "warning-light";
    case 3:
      return "info-light";
    default:
      return "secondary";
  }
}

function incidentTone(style: string | undefined): IncidentTone {
  switch ((style ?? "").toLowerCase()) {
    case "danger":
      return "danger";
    case "warning":
      return "warning";
    case "info":
      return "info";
    case "primary":
      return "primary";
    default:
      return "default";
  }
}

function incidentBadgeVariant(tone: IncidentTone): LightBadge {
  switch (tone) {
    case "danger":
      return "destructive-light";
    case "warning":
      return "warning-light";
    case "info":
      return "info-light";
    case "primary":
      return "success-light";
    default:
      return "warning-light";
  }
}

function incidentIcon(tone: IncidentTone): LucideIcon {
  switch (tone) {
    case "danger":
      return XCircle;
    case "warning":
      return AlertTriangle;
    case "info":
      return Info;
    case "primary":
      return Megaphone;
    default:
      return AlertTriangle;
  }
}

export async function StatusPageView({ data, error }: Props) {
  const t = await getTranslations("StatusPage");

  if (error || !data) {
    return (
      <section className="status-section">
        <Container>
          <div className="status-section__inner">
            <Card className="gap-0 py-0 ring-border/15">
              <CardContent className="flex flex-col items-center gap-3 px-5 py-10 text-center">
                <AlertTriangle
                  className="size-8 text-destructive"
                  aria-hidden
                />
                <h2 className="text-base font-semibold tracking-tight text-ink">
                  {t("errorTitle")}
                </h2>
                <p className="max-w-md text-sm text-ink-subtle">
                  {t("errorDescription")}
                </p>
                <Button asChild>
                  <Link href="/status">
                    <RefreshCw className="size-4" aria-hidden />
                    {t("retry")}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>
    );
  }

  const overallLabel = t(`overall.${data.overall}`);
  const overallDetail = t(`overallDetail.${data.overall}`);
  const fetchedLabel = data.fetchedAt
    ? new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(data.fetchedAt.replace(" ", "T") + "Z"))
    : t("updatedUnknown");

  const statusLabels = {
    up: t("monitor.up"),
    down: t("monitor.down"),
    pending: t("monitor.pending"),
    maintenance: t("monitor.maintenance"),
    unknown: t("monitor.unknown"),
  };

  const serviceName = (name: string) => {
    const key = serviceLabelKey(name);
    return key ? t(`services.${key}`) : name;
  };
  const affected = data.groups.flatMap((group) =>
    group.monitors.filter((monitor) => monitor.current === 0 || monitor.current === 3)
      .map((monitor) => serviceName(monitor.name)),
  );
  const columns = ["service", "status", "checks", "availability", "latency"] as const;

  return (
    <>
      <section className="status-hero" aria-labelledby="status-hero-title">
        <Container className="status-hero__inner">
          <p className="status-hero__eyebrow">{t("eyebrow")}</p>
          <h1 id="status-hero-title" className="status-hero__title">
            {t("title")}
          </h1>
          <p className="status-hero__desc">
            {data.description?.trim() || t("description")}
          </p>
        </Container>
      </section>

      <section className="status-section bg-linear-to-b from-white via-slate-50/40 to-white">
        <Container>
          <div className="status-section__inner">
            <StatusOverallBanner
              overall={data.overall}
              label={overallLabel}
              detail={overallDetail}
              affected={affected.length ? t("affected", { services: affected.join(", ") }) : undefined}
            />

            {data.groups.length === 0 ? (
              <Card className="gap-0 py-0 ring-border/15">
                <CardContent className="flex flex-col items-center gap-2 px-5 py-10 text-center">
                  <p className="text-base font-semibold tracking-tight text-ink">
                    {t("emptyTitle")}
                  </p>
                  <p className="max-w-md text-sm text-ink-subtle">
                    {t("emptyDescription")}
                  </p>
                </CardContent>
              </Card>
            ) : (
              data.groups.map((group) => (
                <div key={group.id} className="status-group">
                  <h2 className="status-group__title">{group.name}</h2>
                  <Card className="gap-0 py-0">
                    <div className="monitor-columns monitor-columns--header" aria-hidden>
                      {columns.map((key) => <span key={key}>{t(`columns.${key}`)}</span>)}
                    </div>
                    <ul>
                      {group.monitors.map((monitor) => {
                        const state = monitor.current == null
                          ? "unknown"
                          : (["down", "up", "pending", "maintenance"] as const)[monitor.current];
                        return (
                          <MonitorRow
                            key={monitor.id}
                            name={serviceName(monitor.name)}
                            badge={<Badge radius="full" variant={monitorBadgeVariant(monitor.current)}>
                              <span aria-hidden className="size-1.5 rounded-full bg-current" />
                              {statusLabels[state]}
                            </Badge>}
                            uptime={formatUptimePercent(monitor.uptime24)}
                            uptimeLabel={t("columns.availability")}
                            ping={monitor.ping == null ? "—" : `${monitor.ping} ms`}
                            pingLabel={t("columns.latency")}
                            latestLabel={t("lastCheck")}
                            latest={monitor.heartbeats.at(-1)?.time}
                          >
                            <HeartbeatBars
                              heartbeats={monitor.heartbeats}
                              hintLabel={t("columns.checks")}
                              statusLabels={statusLabels}
                            />
                          </MonitorRow>
                        );
                      })}
                    </ul>
                  </Card>
                </div>
              ))
            )}

            {data.incidents.length > 0 ? (
              <div className="flex flex-col gap-3">
                <h2 className="status-group__title">{t("incidentsTitle")}</h2>
                {data.incidents.map((incident) => {
                  const tone = incidentTone(incident.style);
                  const Icon = incidentIcon(tone);

                  return (
                    <Card
                      key={incident.id}
                      className="gap-0 py-0 ring-border/15"
                    >
                      <CardContent className="status-banner px-5 py-5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={incidentBadgeVariant(tone)}>
                            <Icon aria-hidden />
                            {t(`incidentStyle.${tone}`)}
                          </Badge>
                        </div>
                        <p className="status-banner__title">{incident.title}</p>
                        {incident.content ? (
                          <p className="status-banner__body">
                            {incident.content}
                          </p>
                        ) : null}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            ) : null}

            <div className="status-footer">
              <p>{t("updatedAt", { time: fetchedLabel })}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
