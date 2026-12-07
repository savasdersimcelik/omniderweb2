"use client";

import { useMemo, useState } from "react";
import {
  CameraIcon,
  BotIcon,
  MessageCircleIcon,
  MessagesSquareIcon,
  SendIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import {
  ChatflowSolutionShowcase,
  type ChatflowToolId,
  type ChatflowToolNode,
  type FlowMetricItem,
  type LookupStatusItem,
} from "@/components/ui/chatflow-solution-showcase";
import "./messaging-ai-handoff.css";

const PLATFORMS = [
  "whatsapp",
  "instagram",
  "messenger",
  "telegram",
] as const satisfies readonly ChatflowToolId[];

type MessagingPlatformId = (typeof PLATFORMS)[number];

const PLATFORM_ICONS = {
  whatsapp: MessageCircleIcon,
  instagram: CameraIcon,
  messenger: MessagesSquareIcon,
  telegram: SendIcon,
} as const;

/** Platform brand accents (categorical identity). */
const PLATFORM_ACCENTS: Record<MessagingPlatformId, string> = {
  whatsapp: "#25D366",
  instagram: "#E4405F",
  messenger: "#0084FF",
  telegram: "#26A5E4",
};

export function MessagingAiHandoffSection() {
  const t = useTranslations("MessagingProductPage.aiHandoff");
  const [platform, setPlatform] = useState<MessagingPlatformId>("whatsapp");

  const tools = useMemo<ChatflowToolNode[]>(
    () =>
      PLATFORMS.map((id) => ({
        id,
        label: t(`showcase.platforms.${id}`),
        Icon: PLATFORM_ICONS[id],
        accent: PLATFORM_ACCENTS[id],
      })),
    [t],
  );

  const flowMetrics = useMemo<FlowMetricItem[]>(
    () => [
      {
        id: "ai",
        label: t("showcase.metrics.ai"),
        value: 68,
        color: "var(--cf-primary)",
      },
      {
        id: "dept",
        label: t("showcase.metrics.dept"),
        value: 19,
        color: "var(--cf-secondary)",
      },
      {
        id: "agent",
        label: t("showcase.metrics.agent"),
        value: 13,
        color: "var(--cf-deep)",
      },
      {
        id: "channels",
        label: t("showcase.metrics.channels"),
        value: 4,
        color: "var(--cf-tertiary)",
      },
    ],
    [t],
  );

  const lookupStatuses = useMemo<LookupStatusItem[]>(
    () => [
      {
        id: "intent",
        label: t("showcase.lookup.intent"),
        count: 12,
        percent: 94,
        color: "var(--cf-primary)",
      },
      {
        id: "kb",
        label: t("showcase.lookup.kb"),
        count: 9,
        percent: 81,
        color: "var(--cf-tertiary)",
      },
      {
        id: "dept",
        label: t("showcase.lookup.dept"),
        count: 4,
        percent: 56,
        color: "var(--cf-secondary)",
      },
      {
        id: "queue",
        label: t("showcase.lookup.queue"),
        count: 2,
        percent: 38,
        color: "var(--cf-deep)",
      },
    ],
    [t],
  );

  return (
    <section
      id="ai-handoff"
      className="messaging-ai-handoff border-t border-line"
      aria-labelledby="messaging-ai-handoff-title"
    >
      <Container className="section">
        <header className="section-intro messaging-ai-handoff__header">
          <div>
            <p className="wa-section-label">
              <BotIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-ai-handoff-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <ChatflowSolutionShowcase
          hubLabel={t("showcase.hubLabel")}
          theme="auto"
          animateBeams
          tools={tools}
          activeTool={platform}
          onToolSelect={(next) => {
            if (next && PLATFORMS.includes(next as MessagingPlatformId)) {
              setPlatform(next as MessagingPlatformId);
            }
          }}
          triggerCopy={{
            title: t(`scenarios.${platform}.one.title`),
            body: t(`scenarios.${platform}.one.body`),
          }}
          lookupCopy={{
            title: t(`scenarios.${platform}.two.title`),
            body: t(`scenarios.${platform}.two.body`),
          }}
          replyCopy={{
            title: t(`scenarios.${platform}.three.title`),
            body: t(`scenarios.${platform}.three.body`),
          }}
          sim={{
            user: t(`scenarios.${platform}.sim.user`),
            bot: t(`scenarios.${platform}.sim.bot`),
            btn1: t(`scenarios.${platform}.sim.btn1`),
            btn2: t(`scenarios.${platform}.sim.btn2`),
          }}
          flowMetrics={flowMetrics}
          lookupStatuses={lookupStatuses}
          matchedIntent={t(`showcase.intents.${platform}`)}
          responseMs={t("showcase.responseMs")}
          liveLabel={t("preview.live")}
          previewTime={t("preview.time")}
          labels={{
            flowHealth: t("showcase.labels.flowHealth"),
            matchedIntent: t("showcase.labels.matchedIntent"),
            avgReply: t("showcase.labels.avgReply"),
            priority: t("showcase.labels.priority"),
            assignee: t("showcase.labels.assignee"),
            lookupSteps: t("showcase.labels.lookupSteps"),
            preview: t(`showcase.labels.preview.${platform}`),
            autoResolve: t("showcase.labels.autoResolve"),
            autoResolveHint: t("showcase.labels.autoResolveHint"),
            priorityMedium: t("showcase.labels.priorityMedium"),
            priorityHigh: t("showcase.labels.priorityHigh"),
          }}
          className="messaging-ai-handoff__showcase"
        />
      </Container>
    </section>
  );
}
