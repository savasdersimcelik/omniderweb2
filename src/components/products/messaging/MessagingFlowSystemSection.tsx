"use client";

import type { ComponentType } from "react";
import {
  GitBranchIcon,
  GitForkIcon,
  HelpCircleIcon,
  PackageIcon,
  UserRoundIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import "./messaging-flow-system.css";

const PIPELINE_NODES = [
  { key: "start", type: "start" },
  { key: "condition", type: "condition" },
  { key: "ai", type: "aiResponse", hub: true },
] as const;

const OUTPUT_NODES = [
  { key: "faq", type: "faq", Icon: HelpCircleIcon },
  { key: "product", type: "productList", Icon: PackageIcon },
  { key: "transfer", type: "transferAgent", Icon: UserRoundIcon },
] as const;

const GROUPS = [
  {
    key: "decide",
    chips: ["condition", "contains", "exact", "validation"],
  },
  {
    key: "ai",
    chips: ["aiResponse", "aiMediaAnalysis", "faq"],
  },
  {
    key: "message",
    chips: ["customMessage", "buttonList", "templateMessage"],
  },
  {
    key: "commerce",
    chips: ["productList", "orderDetail", "appointmentCreate"],
  },
  {
    key: "handoff",
    chips: ["transferDepartment", "transferAgent"],
  },
  {
    key: "connect",
    chips: ["restApi", "webhook", "waitDelay", "setVariable"],
  },
] as const;

export function MessagingFlowSystemSection() {
  const t = useTranslations("MessagingProductPage.flowSystem");

  return (
    <section
      id="flow-system"
      className="messaging-flow-system border-t border-line"
      aria-labelledby="messaging-flow-system-title"
    >
      <Container className="section">
        <header className="messaging-flow-system__header">
          <div>
            <p className="wa-section-label">
              <GitBranchIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-flow-system-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="messaging-flow-system__canvas" aria-label={t("canvasLabel")}>
          <div className="messaging-flow-system__canvas-bar">
            <p className="messaging-flow-system__live">
              <span className="messaging-flow-system__live-dot" aria-hidden="true" />
              {t("liveLabel")}
            </p>
            <p className="messaging-flow-system__canvas-meta">{t("canvasMeta")}</p>
          </div>

          <div className="messaging-flow-system__pipeline">
            <div className="messaging-flow-system__chain">
              {PIPELINE_NODES.map((node, index) => (
                <div key={node.key} className="contents">
                  {index > 0 ? (
                    <span className="messaging-flow-system__arrow" aria-hidden="true" />
                  ) : null}
                  <div
                    className={
                      node.hub
                        ? "messaging-flow-system__node messaging-flow-system__node--hub"
                        : "messaging-flow-system__node"
                    }
                  >
                    <span className="messaging-flow-system__node-kind">
                      {t(`pipeline.${node.key}.kind`)}
                    </span>
                    <p className="messaging-flow-system__node-title">
                      {t(`pipeline.${node.key}.title`)}
                    </p>
                    <span className="messaging-flow-system__node-type">
                      {node.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="messaging-flow-system__branch-col" aria-hidden="true">
              <GitForkIcon className="size-5" />
            </div>

            <div className="messaging-flow-system__outputs">
              {OUTPUT_NODES.map(({ key, type, Icon }) => (
                <OutputRow
                  key={key}
                  Icon={Icon}
                  title={t(`outputs.${key}.title`)}
                  type={type}
                />
              ))}
            </div>
          </div>

          <div className="messaging-flow-system__log">
            <p className="messaging-flow-system__log-label">{t("logLabel")}</p>
            <p className="messaging-flow-system__log-text">{t("logText")}</p>
          </div>
        </div>

        <div className="messaging-flow-system__toolkit">
          {GROUPS.map((group) => (
            <article
              key={group.key}
              className="messaging-flow-system__group"
              aria-label={t(`groups.${group.key}.title`)}
            >
              <h3 className="messaging-flow-system__group-title">
                {t(`groups.${group.key}.title`)}
              </h3>
              <p className="messaging-flow-system__group-desc">
                {t(`groups.${group.key}.desc`)}
              </p>
              <div className="messaging-flow-system__chips">
                {group.chips.map((chip) => (
                  <span key={chip} className="messaging-flow-system__chip">
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function OutputRow({
  Icon,
  title,
  type,
}: {
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>;
  title: string;
  type: string;
}) {
  return (
    <div className="messaging-flow-system__output">
      <span className="messaging-flow-system__output-icon">
        <Icon className="size-3.5" aria-hidden="true" />
      </span>
      <span className="messaging-flow-system__output-copy">
        <span className="messaging-flow-system__output-title">{title}</span>
        <span className="messaging-flow-system__output-type">{type}</span>
      </span>
    </div>
  );
}
