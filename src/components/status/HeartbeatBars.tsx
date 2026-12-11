"use client";

import { useState } from "react";
import type { KumaHeartbeat } from "@/lib/status/uptime-kuma";
import { useLocale } from "next-intl";
import { formatCheckTime } from "@/lib/status/format-check-time";

type Props = {
  heartbeats: KumaHeartbeat[];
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

export function HeartbeatBars({ heartbeats, hintLabel, statusLabels }: Props) {
  const locale = useLocale();
  const [active, setActive] = useState<number | null>(null);
  const beat = active == null ? undefined : heartbeats[active];
  const summary = beat && [
    formatCheckTime(beat.time, locale), statusLabel(beat.status, statusLabels),
    beat.ping == null ? null : `${beat.ping} ms`,
  ].filter(Boolean).join(" · ");

  if (!heartbeats.length) return <span className="text-xs text-muted-foreground">{statusLabels.unknown}</span>;

  return (
    <div className="status-history" onPointerLeave={() => setActive(null)}>
      <div className="status-bars" aria-hidden>
        {heartbeats.map((item, index) => (
          <span key={index} className={`status-bars__tick ${tickClass(item.status)}`}
            data-active={active === index || undefined} />
        ))}
      </div>
      <input type="range" className="history-selector" min={0} max={heartbeats.length - 1}
        aria-label={hintLabel} aria-valuetext={summary || statusLabel(heartbeats.at(-1)?.status, statusLabels)}
        value={active ?? heartbeats.length - 1}
        onChange={(event) => setActive(event.currentTarget.valueAsNumber)}
        onFocus={() => setActive(heartbeats.length - 1)}
        onBlur={() => setActive(null)}
        onPointerMove={(event) => {
          if (event.pointerType !== "mouse") return;
          const rect = event.currentTarget.getBoundingClientRect();
          const index = Math.floor((event.clientX - rect.left) * heartbeats.length / rect.width);
          setActive(Math.max(0, Math.min(heartbeats.length - 1, index)));
        }}
      />
      {summary && <span className="history-readout">{summary}</span>}
    </div>
  );
}
