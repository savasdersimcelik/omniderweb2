import { CheckCircle2, AlertTriangle, Wrench, HelpCircle, XCircle } from "lucide-react";
import type { OverallStatus } from "@/lib/status/uptime-kuma";
import { cn } from "@/lib/utils";

type Props = {
  overall: OverallStatus;
  label: string;
  detail: string;
  affected?: string;
};

const ICONS = {
  operational: CheckCircle2,
  degraded: AlertTriangle,
  major: XCircle,
  maintenance: Wrench,
  unknown: HelpCircle,
} as const;

export function StatusOverallBanner({ overall, label, detail, affected }: Props) {
  const Icon = ICONS[overall];

  return (
    <div
      className={cn("status-overall", `status-overall--${overall}`)}
      role="status"
      aria-live="polite"
    >
      <Icon className="status-overall__icon" aria-hidden />
      <div className="status-overall__copy">
        <p className="status-overall__label">{label}</p>
        <p className="status-overall__detail">{detail}</p>
        {affected && <p className="text-sm font-medium">{affected}</p>}
      </div>
    </div>
  );
}
