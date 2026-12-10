"use client";

import Image from "next/image";
import {
  CalendarX2Icon,
  LockKeyholeIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./appointments-sections.css";
import "./appointments-conflict.css";

const POINTS = [
  { id: "lock", Icon: LockKeyholeIcon, tone: "lock" },
  { id: "race", Icon: ZapIcon, tone: "race" },
  { id: "day", Icon: CalendarX2Icon, tone: "day" },
] as const;

export function AppointmentsConflictGuardSection() {
  const t = useTranslations("AppointmentsProductPage.conflict");

  return (
    <section
      id="appointments-conflict"
      className="ap-section ap-section--conflict border-t border-line"
      aria-labelledby="appointments-conflict-title"
    >
      <Container className="section">
        <div className="ap-split motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <div className="ap-copy">
            <header className="section-intro">
              <p className="wa-section-label">
                <ShieldCheckIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id="appointments-conflict-title" className="heading-section">
                {t("title")}
              </h2>
              <p className="text-body text-pretty">{t("subtitle")}</p>
            </header>

            <ul className="ap-conflict__points w-full !grid-cols-1">
              {POINTS.map(({ id, Icon, tone }) => (
                <li key={id} className="ap-conflict__point">
                  <IconTile
                    variant="soft"
                    size="default"
                    aria-hidden="true"
                    className={cn("ap-conflict__tile", `is-${tone}`)}
                  >
                    <Icon />
                  </IconTile>
                  <div className="min-w-0">
                    <h3 className="ap-conflict__point-title">{t(`points.${id}.title`)}</h3>
                    <p className="ap-conflict__point-body text-pretty">{t(`points.${id}.body`)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <article
            className="ap-widget ap-visual-frame flex flex-col justify-between"
            aria-label={t("demoLabel")}
          >
            <Image
              src="/images/products/appointments/conflict-guard-scene.jpg"
              alt={t("demoTitle")}
              width={1200}
              height={900}
              className="w-full flex-1 object-cover"
            />
            <div className="ap-visual-overlay">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex -space-x-1.5 shrink-0" aria-hidden="true">
                  <PlatformIcon name="whatsapp" alt="" size={18} frameClassName="h-7 w-7 border border-line bg-surface" />
                  <PlatformIcon name="instagram" alt="" size={18} frameClassName="h-7 w-7 border border-line bg-surface" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {t("resultTitle")}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {t("resultBody")}
                  </p>
                </div>
              </div>
              <Badge variant="success-light" radius="full">
                {t("locked")}
              </Badge>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
