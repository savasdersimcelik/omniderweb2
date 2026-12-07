"use client";

import { useState } from "react";
import {
  ArchiveRestoreIcon,
  CheckCheckIcon,
  ClockIcon,
  FolderInputIcon,
  LayersIcon,
  MailCheckIcon,
  ShieldCheckIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./email-lifecycle-theme.css";

export type EmailLifecycleNamespace =
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook";

type LifecycleTab = "bulk" | "defaults" | "retention";

const TABS = [
  { key: "bulk" as const, Icon: CheckCheckIcon },
  { key: "defaults" as const, Icon: UsersIcon },
  { key: "retention" as const, Icon: ClockIcon },
] as const;

const HIGHLIGHTS = [
  { key: "bulk" as const, Icon: FolderInputIcon },
  { key: "defaults" as const, Icon: MailCheckIcon },
  { key: "retention" as const, Icon: ShieldCheckIcon },
] as const;

const BULK_ROWS = ["row1", "row2", "row3"] as const;
const DEFAULT_FIELDS = [
  "displayName",
  "sender",
  "replyTo",
  "cc",
  "bcc",
] as const;
const RETENTION_STEPS = ["spam", "trash", "tombstone"] as const;

const TITLE_IDS: Record<EmailLifecycleNamespace, string> = {
  PlatformEmail: "em-lifecycle-title",
  PlatformGmail: "gm-lifecycle-title",
  PlatformOutlook: "ol-lifecycle-title",
};

/**
 * Shared corporate email governance section covering bulk actions, sending defaults, and retention.
 */
export function EmailLifecycleSection({
  namespace,
}: {
  namespace: EmailLifecycleNamespace;
}) {
  const t = useTranslations(`${namespace}.lifecycle`);
  const [tab, setTab] = useState<LifecycleTab>("bulk");

  return (
    <section
      id="email-governance"
      className="el-section border-t border-line"
      aria-labelledby={TITLE_IDS[namespace]}
    >
      <Container className="section">
        <div className="el-layout">
          <div className="section-intro el-copy">
            <p className="wa-section-label">
              <LayersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id={TITLE_IDS[namespace]}
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <div className="el-highlights">
              {HIGHLIGHTS.map(({ key, Icon }) => (
                <article key={key} className="el-highlight">
                  <span className="el-highlight-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <div>
                    <h3>{t(`highlights.${key}.title`)}</h3>
                    <p>{t(`highlights.${key}.body`)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="el-stage">
            <article className="el-console" aria-label={t("console.label")}>
              <header className="el-console-head">
                <div>
                  <p className="el-console-kicker">{t("console.kicker")}</p>
                  <h3 className="el-console-title">{t("console.title")}</h3>
                </div>
                <div
                  className="el-seg"
                  role="tablist"
                  aria-label={t("tabsLabel")}
                >
                  {TABS.map(({ key, Icon }) => {
                    const active = tab === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={cn("el-seg-btn", active && "is-on")}
                        onClick={() => setTab(key)}
                      >
                        <Icon size={14} aria-hidden="true" />
                        <span>{t(`tabs.${key}`)}</span>
                      </button>
                    );
                  })}
                </div>
              </header>

              {tab === "bulk" ? (
                <div className="el-panel">
                  <div className="el-bulk-bar">
                    <span className="el-bulk-count">
                      {t("bulk.selectedBadge")}
                    </span>
                    <div className="el-bulk-actions" aria-hidden="true">
                      <span>
                        <CheckCheckIcon size={13} />
                        {t("bulk.actions.read")}
                      </span>
                      <span>
                        <FolderInputIcon size={13} />
                        {t("bulk.actions.move")}
                      </span>
                      <span>
                        <Trash2Icon size={13} />
                        {t("bulk.actions.trash")}
                      </span>
                      <span>
                        <ArchiveRestoreIcon size={13} />
                        {t("bulk.actions.restore")}
                      </span>
                    </div>
                  </div>
                  <ul className="el-rows">
                    {BULK_ROWS.map((row) => (
                      <li key={row} className="el-row">
                        <span className="el-check" aria-hidden="true">
                          ✓
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="el-row-subject">
                            {t(`bulk.rows.${row}.subject`)}
                          </p>
                          <p className="el-row-meta">
                            {t(`bulk.rows.${row}.sender`)}
                          </p>
                        </div>
                        <span className="el-row-tag">
                          {t(`bulk.rows.${row}.folder`)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="el-panel-note">{t("bulk.note")}</p>
                </div>
              ) : null}

              {tab === "defaults" ? (
                <div className="el-panel">
                  <dl className="el-defaults-list">
                    {DEFAULT_FIELDS.map((field) => (
                      <div key={field} className="el-default-item">
                        <dt>{t(`defaults.fields.${field}.label`)}</dt>
                        <dd>{t(`defaults.fields.${field}.value`)}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="el-panel-note">{t("defaults.note")}</p>
                </div>
              ) : null}

              {tab === "retention" ? (
                <div className="el-panel">
                  <ol className="el-retention-list">
                    {RETENTION_STEPS.map((step, index) => (
                      <li key={step} className="el-retention-item">
                        <span className="el-retention-badge">
                          {t(`retention.steps.${step}.badge`)}
                        </span>
                        <div className="min-w-0">
                          <p className="el-retention-title">
                            {index + 1}. {t(`retention.steps.${step}.title`)}
                          </p>
                          <p className="el-retention-body">
                            {t(`retention.steps.${step}.body`)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p className="el-panel-note">{t("retention.note")}</p>
                </div>
              ) : null}
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
