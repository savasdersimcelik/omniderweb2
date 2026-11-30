"use client";

import { useEffect, useState } from "react";
import {
  FolderKanbanIcon,
  FolderOpenIcon,
  InboxIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TagsIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./email-folder-routing-theme.css";

export type EmailFolderRoutingNamespace =
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook";

const SCENES = [
  "orders",
  "finance",
  "verification",
  "spam",
  "uncategorized",
] as const;

type SceneKey = (typeof SCENES)[number];

const POINTS = [
  { key: "auto" as const, Icon: SparklesIcon },
  { key: "catalog" as const, Icon: FolderKanbanIcon },
  { key: "custom" as const, Icon: TagsIcon },
  { key: "safe" as const, Icon: ShieldCheckIcon },
] as const;

const CONFIG: Record<EmailFolderRoutingNamespace, { titleId: string }> = {
  PlatformEmail: { titleId: "em-fold-title" },
  PlatformGmail: { titleId: "gm-fold-title" },
  PlatformOutlook: { titleId: "ol-fold-title" },
};

type EmailFolderRoutingSectionProps = {
  namespace: EmailFolderRoutingNamespace;
};

export function EmailFolderRoutingSection({
  namespace,
}: EmailFolderRoutingSectionProps) {
  const t = useTranslations(`${namespace}.folderRouting`);
  const config = CONFIG[namespace];
  const [sceneIndex, setSceneIndex] = useState(0);
  const activeScene = SCENES[sceneIndex] ?? SCENES[0];

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % SCENES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const selectScene = (key: SceneKey) => {
    const index = SCENES.indexOf(key);
    if (index >= 0) setSceneIndex(index);
  };

  return (
    <section
      id="folder-routing"
      className="wa-fold border-t border-line"
      aria-labelledby={config.titleId}
    >
      <Container className="section">
        <div className="wa-fold__layout">
          <div className="wa-fold__copy">
            <p className="wa-section-label">
              <FolderOpenIcon />
              {t("eyebrow")}
            </p>
            <h2
              id={config.titleId}
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <ul className="wa-fold__points">
              {POINTS.map(({ key, Icon }) => (
                <li key={key}>
                  <span className="wa-fold__point-icon">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <strong>{t(`points.${key}.title`)}</strong>
                    <span>{t(`points.${key}.body`)}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="wa-fold__stage">
            <article
              className="wa-fold__board"
              aria-label={t("board.kicker")}
            >
              <header className="wa-fold__board-head">
                <p className="wa-fold__kicker">{t("board.kicker")}</p>
                <p className="wa-fold__live">
                  <span className="wa-fold__live-dot" />
                  {t("board.live")}
                </p>
              </header>

              <div
                key={activeScene}
                className={cn("wa-fold__mail", "is-filing", "is-swap")}
              >
                <div className="wa-fold__mail-meta">
                  <p className="wa-fold__from">
                    {t(`scenes.${activeScene}.from`)}
                  </p>
                  <span className="wa-fold__ai-badge">
                    <SparklesIcon className="h-3 w-3" aria-hidden="true" />
                    {t("board.ai")}
                  </span>
                </div>
                <p className="wa-fold__subject">
                  {t(`scenes.${activeScene}.subject`)}
                </p>
                <p className="wa-fold__preview">
                  {t(`scenes.${activeScene}.preview`)}
                </p>
              </div>

              <div className="wa-fold__bridge" aria-hidden="true">
                <InboxIcon className="h-3.5 w-3.5" />
                {t("board.then")}
              </div>

              <div className="wa-fold__folders" role="presentation">
                {SCENES.map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={cn(
                      "wa-fold__folder",
                      key === activeScene && "is-target",
                    )}
                    onClick={() => selectScene(key)}
                    aria-pressed={key === activeScene}
                  >
                    <span className="wa-fold__folder-name">
                      {t(`folders.${key}.name`)}
                    </span>
                    <span className="wa-fold__folder-desc">
                      {t(`folders.${key}.desc`)}
                    </span>
                  </button>
                ))}
              </div>

              <p className="wa-fold__caption">{t("board.caption")}</p>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
