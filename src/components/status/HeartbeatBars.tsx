"use client";

import { useMemo, useState } from "react";
import type { KumaHeartbeat } from "@/lib/status/uptime-kuma";
import { cn } from "@/lib/utils";

type Props = {
  heartbeats: KumaHeartbeat[];
  olderLabel: string;
  nowLabel: string;
  hintLabel: string;
  statusLabels: {
    up: string;
    down: string;
    pending: string;
    maintenance: string;
    unknown: string;
  };
};

function tickClass(status: number | undefined) {
  switch (status) {
    case 1:
      return "status-bars__tick--up";
    case 0:
      return "status-bars__tick--down";
    case 2:
      return "status-bars__tick--pending";
    case 3:
      return "status-bars__tick--maintenance";
    default:
      return "";
  }
}

function statusLabel(
  status: number | undefined,
  labels: Props["statusLabels"],
) {
  switch (status) {
    case 1:
      return labels.up;
    case 0:
      return labels.down;
    case 2:
      return labels.pending;
    case 3:
      return labels.maintenance;
    default:
      return labels.unknown;
  }
}

function formatBeatTime(raw: string) {
  const normalized = raw.includes("T") ? raw : raw.replace(" ", "T");
  const withZone = /Z$|[+-]\d{2}:?\d{2}$/.test(normalized)
    ? normalized
    : `${normalized}Z`;
  const date = new Date(withZone);
  if (Number.isNaN(date.getTime())) return raw;
  return new Intl.DateTimeFormat(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function HeartbeatBars({
  heartbeats,
  olderLabel,
  nowLabel,
  hintLabel,
  statusLabels,
}: Props) {
  const [active, setActive] = useState<number | null>(null);
  const ticks = useMemo(
    () =>
      heartbeats.length > 0
        ? heartbeats
        : (Array.from({ length: 40 }, () => null) as (KumaHeartbeat | null)[]),
    [heartbeats],
  );

  const activeBeat = active != null ? ticks[active] : null;
  const summary =
    activeBeat != null
      ? [
          formatBeatTime(activeBeat.time),
          statusLabel(activeBeat.status, statusLabels),
          activeBeat.ping != null ? `${activeBeat.ping} ms` : null,
        ]
          .filter(Boolean)
          .join(" · ")
      : hintLabel;

  return (
    <div className="flex flex-col gap-1.5">
      <p
        className="status-bars__summary"
        aria-live="polite"
      >
        {summary}
      </p>
      <div
        className="status-bars"
        role="img"
        aria-label={summary}
        onMouseLeave={() => setActive(null)}
      >
        {ticks.map((beat, index) => (
          <button
            key={beat ? `${beat.time}-${index}` : `empty-${index}`}
            type="button"
            className={cn(
              "status-bars__tick",
              beat ? tickClass(beat.status) : "",
              active != null && active !== index && "status-bars__tick--dim",
              active === index && "status-bars__tick--active",
            )}
            aria-label={
              beat
                ? [
                    formatBeatTime(beat.time),
                    statusLabel(beat.status, statusLabels),
                    beat.ping != null ? `${beat.ping} ms` : null,
                  ]
                    .filter(Boolean)
                    .join(", ")
                : statusLabels.unknown
            }
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
          />
        ))}
      </div>
      <div className="status-bars__labels">
        <span>{olderLabel}</span>
        <span>{nowLabel}</span>
      </div>
    </div>
  );
}
