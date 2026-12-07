"use client";

import { useState } from "react";
import {
  ActivityIcon,
  ArrowLeftRightIcon,
  CheckCircle2Icon,
  EyeIcon,
  FileEditIcon,
  FolderSyncIcon,
  MousePointerClickIcon,
  PaperclipIcon,
  RefreshCwIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";
import "./email-sync-theme.css";

export type EmailSyncNamespace = "PlatformGmail" | "PlatformOutlook";
type SyncScene = "echo" | "trash" | "tracking";

const SCENES = [
  { key: "echo" as const, Icon: SendIcon },
  { key: "trash" as const, Icon: Trash2Icon },
  { key: "tracking" as const, Icon: EyeIcon },
] as const;

const PILLARS = [
  { key: "thread" as const, Icon: RefreshCwIcon },
  { key: "draft" as const, Icon: FileEditIcon },
  { key: "attachments" as const, Icon: PaperclipIcon },
  { key: "tracking" as const, Icon: MousePointerClickIcon },
] as const;

const CONFIG: Record<
  EmailSyncNamespace,
  { titleId: string; platform: "gmail" | "outlook" }
> = {
  PlatformGmail: { titleId: "gm-sync-title", platform: "gmail" },
  PlatformOutlook: { titleId: "ol-sync-title", platform: "outlook" },
};

/**
 * Interactive bidirectional mailbox sync & open/click tracking showcase for Gmail and Outlook.
 */
export function EmailTwoWaySyncSection({
  namespace,
}: {
  namespace: EmailSyncNamespace;
}) {
  const config = CONFIG[namespace];
  const t = useTranslations(`${namespace}.twoWaySync`);
  const [scene, setScene] = useState<SyncScene>("echo");

  return (
    <section
      id="two-way-sync"
      className="es-sync border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <header className="section-intro es-sync__intro">
          <div>
            <p className="wa-section-label">
              <ArrowLeftRightIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id={config.titleId} className="heading-section mt-3 text-balance">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="es-sync__shell">
          <div className="es-sync__bar">
            <div
              className="es-sync__tabs"
              role="tablist"
              aria-label={t("tabsLabel")}
            >
              {SCENES.map(({ key, Icon }) => {
                const active = scene === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={cn("es-sync__tab", active && "is-on")}
                    onClick={() => setScene(key)}
                  >
                    <Icon size={15} aria-hidden="true" />
                    <span>{t(`tabs.${key}`)}</span>
                  </button>
                );
              })}
            </div>
            <span className="es-sync__live">
              <ActivityIcon size={14} aria-hidden="true" />
              {t(`scenes.${scene}.badge`)}
            </span>
          </div>

          <div className="es-sync__stage">
            <article className="es-sync__card is-provider">
              <header className="es-sync__card-head">
                <div className="es-sync__brand">
                  <PlatformIcon name={config.platform} size={20} frameClassName="h-8 w-8 rounded-lg bg-white ring-1 ring-line" />
                  <div>
                    <p className="es-sync__card-kicker">{t("providerLabel")}</p>
                    <h3 className="es-sync__card-title">
                      {t(`scenes.${scene}.providerTitle`)}
                    </h3>
                  </div>
                </div>
                <span className="es-sync__chip">
                  {t(`scenes.${scene}.providerTag`)}
                </span>
              </header>

              <div className="es-sync__body">
                <p className="es-sync__subject">
                  {t(`scenes.${scene}.subject`)}
                </p>
                <p className="es-sync__excerpt">
                  {t(`scenes.${scene}.providerBody`)}
                </p>
              </div>

              <footer className="es-sync__foot">
                <CheckCircle2Icon size={15} aria-hidden="true" />
                <span>{t(`scenes.${scene}.providerMeta`)}</span>
              </footer>
            </article>

            <div className="es-sync__bridge" aria-hidden="true">
              <span className="es-sync__bridge-line" />
              <span className="es-sync__bridge-pill">
                <FolderSyncIcon size={15} />
                {t(`scenes.${scene}.bridge`)}
              </span>
              <span className="es-sync__bridge-line" />
            </div>

            <article className="es-sync__card is-omnider">
              <header className="es-sync__card-head">
                <div className="es-sync__brand">
                  <span className="es-sync__omni-mark" aria-hidden="true">
                    O
                  </span>
                  <div>
                    <p className="es-sync__card-kicker">{t("omniderLabel")}</p>
                    <h3 className="es-sync__card-title">
                      {t(`scenes.${scene}.omniderTitle`)}
                    </h3>
                  </div>
                </div>
                <span className="es-sync__chip is-accent">
                  {t(`scenes.${scene}.omniderTag`)}
                </span>
              </header>

              <div className="es-sync__body">
                <div className="es-sync__timeline">
                  <div className="es-sync__event">
                    <strong>{t(`scenes.${scene}.event1Title`)}</strong>
                    <span>{t(`scenes.${scene}.event1Time`)}</span>
                  </div>
                  <div className="es-sync__event is-highlight">
                    <strong>{t(`scenes.${scene}.event2Title`)}</strong>
                    <span>{t(`scenes.${scene}.event2Time`)}</span>
                  </div>
                </div>
                <p className="es-sync__excerpt mt-3">
                  {t(`scenes.${scene}.omniderBody`)}
                </p>
              </div>

              <footer className="es-sync__foot">
                <CheckCircle2Icon size={15} aria-hidden="true" />
                <span>{t(`scenes.${scene}.omniderMeta`)}</span>
              </footer>
            </article>
          </div>

          <p className="es-sync__caption">{t(`scenes.${scene}.caption`)}</p>
        </div>

        <ul className="es-sync__pillars">
          {PILLARS.map(({ key, Icon }) => (
            <li key={key}>
              <span className="es-sync__pillar-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <h3>{t(`pillars.${key}.title`)}</h3>
              <p>{t(`pillars.${key}.body`)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
