"use client";

import { useMemo, useState } from "react";
import {
  CalendarDaysIcon,
  GitBranchIcon,
  MegaphoneIcon,
  ShoppingBagIcon,
  UtensilsCrossedIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import {
  ChatflowSolutionShowcase,
  type ChatflowToolNode,
  type FlowMetricItem,
  type LookupStatusItem,
} from "@/components/ui/chatflow-solution-showcase";
import "./chatflow-theme.css";

export type ChatflowNamespace =
  | "PlatformWhatsAppBusiness"
  | "PlatformWhatsAppPersonal"
  | "PlatformInstagram"
  | "PlatformMessenger"
  | "PlatformLine"
  | "PlatformTelegram"
  | "PlatformWebchat"
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook"
  | "PlatformGoogleBusiness"
  | "PlatformSms";

type ShowcaseToolId = "ecommerce" | "booking" | "lead" | "restaurant";

const TOOLS: ShowcaseToolId[] = [
  "ecommerce",
  "booking",
  "lead",
  "restaurant",
];

const TOOL_ICONS = {
  ecommerce: ShoppingBagIcon,
  booking: CalendarDaysIcon,
  lead: MegaphoneIcon,
  restaurant: UtensilsCrossedIcon,
} as const;

/** Colors resolve from platform CSS via --cf-* (see chatflow-theme.css). */
const TOOL_ACCENTS: Record<ShowcaseToolId, string> = {
  ecommerce: "var(--cf-primary)",
  booking: "var(--cf-tertiary)",
  lead: "var(--cf-quaternary)",
  restaurant: "var(--cf-secondary)",
};

type ChatflowSectionProps = {
  namespace: ChatflowNamespace;
};

export function ChatflowSection({ namespace }: ChatflowSectionProps) {
  const t = useTranslations(`${namespace}.chatflow`);
  const [tool, setTool] = useState<ShowcaseToolId>("ecommerce");

  const tools = useMemo<ChatflowToolNode[]>(
    () =>
      TOOLS.map((id) => ({
        id,
        label: t(`showcase.tools.${id}`),
        Icon: TOOL_ICONS[id],
        accent: TOOL_ACCENTS[id],
      })),
    [t],
  );

  const flowMetrics = useMemo<FlowMetricItem[]>(
    () => [
      {
        id: "matched",
        label: t("showcase.metrics.matched"),
        value: 94,
        color: "var(--cf-primary)",
      },
      {
        id: "routed",
        label: t("showcase.metrics.routed"),
        value: 71,
        color: "var(--cf-secondary)",
      },
      {
        id: "auto",
        label: t("showcase.metrics.auto"),
        value: 58,
        color: "var(--cf-tertiary)",
      },
      {
        id: "handoff",
        label: t("showcase.metrics.handoff"),
        value: 12,
        color: "var(--cf-deep)",
      },
    ],
    [t],
  );

  const lookupStatuses = useMemo<LookupStatusItem[]>(
    () => [
      {
        id: "crm",
        label: t("showcase.lookup.crm"),
        count: 8,
        percent: 92,
        color: "var(--cf-primary)",
      },
      {
        id: "stock",
        label: t("showcase.lookup.stock"),
        count: 12,
        percent: 78,
        color: "var(--cf-tertiary)",
      },
      {
        id: "policy",
        label: t("showcase.lookup.policy"),
        count: 5,
        percent: 64,
        color: "var(--cf-secondary)",
      },
      {
        id: "queue",
        label: t("showcase.lookup.queue"),
        count: 3,
        percent: 41,
        color: "var(--cf-deep)",
      },
    ],
    [t],
  );

  return (
    <section
      id="chatflow"
      className="wa-chatflow border-t border-line"
      aria-labelledby="wa-chatflow-title"
    >
      <Container className="section">
        <div className="wa-section-stack">
          <header className="mx-auto max-w-3xl text-center">
            <p className="wa-section-label">
              <GitBranchIcon />
              {t("eyebrow")}
            </p>
            <h2
              id="wa-chatflow-title"
              className="heading-section mt-3 whitespace-pre-line text-balance"
            >
              {t("title")}
            </h2>
            <p className="text-body mt-4">{t("subtitle")}</p>
          </header>

          <div className="mt-10 sm:mt-12 lg:mt-14">
            <ChatflowSolutionShowcase
              hubLabel={t("showcase.hubLabel")}
              theme="auto"
              animateBeams
              tools={tools}
              activeTool={tool}
              onToolSelect={(next) => {
                if (next && TOOLS.includes(next as ShowcaseToolId)) {
                  setTool(next as ShowcaseToolId);
                }
              }}
              triggerCopy={{
                title: t(`scenarios.${tool}.one.title`),
                body: t(`scenarios.${tool}.one.body`),
              }}
              lookupCopy={{
                title: t(`scenarios.${tool}.two.title`),
                body: t(`scenarios.${tool}.two.body`),
              }}
              replyCopy={{
                title: t(`scenarios.${tool}.three.title`),
                body: t(`scenarios.${tool}.three.body`),
              }}
              sim={{
                user: t(`scenarios.${tool}.sim.user`),
                bot: t(`scenarios.${tool}.sim.bot`),
                btn1: t(`scenarios.${tool}.sim.btn1`),
                btn2: t(`scenarios.${tool}.sim.btn2`),
              }}
              flowMetrics={flowMetrics}
              lookupStatuses={lookupStatuses}
              matchedIntent={t(`showcase.intents.${tool}`)}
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
                preview: t("showcase.labels.preview"),
                autoResolve: t("showcase.labels.autoResolve"),
                autoResolveHint: t("showcase.labels.autoResolveHint"),
                priorityMedium: t("showcase.labels.priorityMedium"),
                priorityHigh: t("showcase.labels.priorityHigh"),
              }}
              className="wa-chatflow__showcase"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
