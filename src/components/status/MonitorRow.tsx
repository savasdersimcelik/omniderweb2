"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { formatCheckTime } from "@/lib/status/format-check-time";
import { useLocale } from "next-intl";

type Props = {
  name: string;
  badge: ReactNode;
  children: ReactNode;
  uptime: string;
  uptimeLabel: string;
  ping: string;
  pingLabel: string;
  latest?: string;
  latestLabel: string;
};

export function MonitorRow({ name, badge, children, uptime, uptimeLabel, ping, pingLabel, latest, latestLabel }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const locale = useLocale();
  return (
    <li className="monitor-columns monitor-row">
      <h3 className="monitor-name hidden md:block">{name}</h3>
      <div className="hidden md:block">{badge}</div>
      <h3 className="md:hidden">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}
          className="flex min-h-11 w-full items-center gap-2 text-start">
          <span className="monitor-name me-auto">{name}</span>{badge}
          <ChevronDown aria-hidden className={open ? "size-4 rotate-180" : "size-4"} />
        </button>
      </h3>
      {children}
      <span className="monitor-value hidden md:block"><span className="sr-only">{uptimeLabel} </span>{uptime}</span>
      <span className="monitor-value hidden md:block"><span className="sr-only">{pingLabel} </span>{ping}</span>
      <dl id={id} hidden={!open} className="monitor-details md:hidden">
        <div><dt>{uptimeLabel}</dt><dd>{uptime}</dd></div>
        <div><dt>{pingLabel}</dt><dd>{ping}</dd></div>
        <div><dt>{latestLabel}</dt><dd>{open && latest ? formatCheckTime(latest, locale) : "—"}</dd></div>
      </dl>
    </li>
  );
}
