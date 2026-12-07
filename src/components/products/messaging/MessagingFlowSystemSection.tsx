"use client";

import { useEffect, useState, useSyncExternalStore, type ComponentType } from "react";
import {
  Building2Icon,
  GitBranchIcon,
  HelpCircleIcon,
  MessageSquareIcon,
  PackageIcon,
  PlayIcon,
  SparklesIcon,
  UserRoundIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import "./messaging-flow-system.css";

type NodeIcon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

type StepId = "start" | "condition" | "a" | "b";

const PATHS = [
  {
    key: "support",
    a: {
      id: "faq",
      type: "faq",
      Icon: HelpCircleIcon,
      tone: "knowledge",
    },
    b: {
      id: "ai",
      type: "aiResponse",
      Icon: SparklesIcon,
      tone: "ai",
    },
  },
  {
    key: "sales",
    a: {
      id: "product",
      type: "productList",
      Icon: PackageIcon,
      tone: "commerce",
    },
    b: {
      id: "message",
      type: "templateMessage",
      Icon: MessageSquareIcon,
      tone: "message",
    },
  },
  {
    key: "handoff",
    a: {
      id: "dept",
      type: "transferDepartment",
      Icon: Building2Icon,
      tone: "team",
    },
    b: {
      id: "agent",
      type: "transferAgent",
      Icon: UserRoundIcon,
      tone: "agent",
    },
  },
] as const;

const STEP_ORDER: readonly StepId[] = ["start", "condition", "a", "b"];

const FAN_EDGES = [
  {
    key: "support",
    d: "M 474 8 L 474 28 L 158 28 Q 142 28 142 44 L 142 72",
  },
  {
    key: "sales",
    d: "M 474 8 L 474 72",
  },
  {
    key: "handoff",
    d: "M 474 8 L 474 28 L 790 28 Q 806 28 806 44 L 806 72",
  },
] as const;

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function MessagingFlowSystemSection() {
  const t = useTranslations("MessagingProductPage.flowSystem");
  const reduced = usePrefersReducedMotion();

  const [pathIndex, setPathIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setStepIndex((current) => {
        if (current + 1 < STEP_ORDER.length) return current + 1;
        setPathIndex((p) => (p + 1) % PATHS.length);
        return 0;
      });
    }, 1100);
    return () => window.clearInterval(id);
  }, [reduced]);

  const activePath = reduced ? 0 : pathIndex;
  const activeStep = reduced ? "start" : STEP_ORDER[stepIndex];
  const livePath = PATHS[activePath];

  const trunkHot =
    activeStep === "condition" || activeStep === "a" || activeStep === "b";
  const fanHot = activeStep === "a" || activeStep === "b";
  const laneHot = activeStep === "b";

  return (
    <section
      id="flow-system"
      className="messaging-flow-system border-t border-line"
      aria-labelledby="messaging-flow-system-title"
    >
      <Container className="section">
        <header className="section-intro messaging-flow-system__header">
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

        <div
          className="messaging-flow-system__canvas"
          aria-label={t("canvasLabel")}
        >
          <div className="messaging-flow-system__canvas-bar">
            <p className="messaging-flow-system__live">
              <span
                className="messaging-flow-system__live-dot"
                aria-hidden="true"
              />
              {t("liveLabel")}
            </p>
            <p className="messaging-flow-system__canvas-meta">
              {t("pipeline.start.title")}
              {" → "}
              {t("pipeline.condition.title")}
              {" → "}
              {t(`branches.${livePath.key}.label`)}
              {" → "}
              {t(`outputs.${livePath.a.id}.title`)}
              {" → "}
              {t(`outputs.${livePath.b.id}.title`)}
            </p>
          </div>

          <div className="messaging-flow-system__board">
            <div className="messaging-flow-system__trunk-col">
              <FlowNodeCard
                Icon={PlayIcon}
                kind={t("pipeline.start.kind")}
                title={t("pipeline.start.title")}
                type="start"
                tone="trigger"
                variant="start"
                active={activeStep === "start"}
                handle="bottom"
              />

              <Connector
                hot={trunkHot}
                pulse={!reduced && activeStep === "condition"}
              />

              <FlowNodeCard
                Icon={GitBranchIcon}
                kind={t("pipeline.condition.kind")}
                title={t("pipeline.condition.title")}
                type="condition"
                tone="branch"
                variant="condition"
                active={activeStep === "condition"}
                handle="both"
              />
            </div>

            <div className="messaging-flow-system__fan-mobile">
              <Connector hot={fanHot} pulse={!reduced && activeStep === "a"} />
            </div>

            <div className="messaging-flow-system__fan" aria-hidden="true">
              <svg
                className="messaging-flow-system__fan-svg"
                viewBox="0 0 948 80"
                fill="none"
                preserveAspectRatio="none"
              >
                {FAN_EDGES.map((edge, index) => {
                  const hot = fanHot && index === activePath;
                  return (
                    <path
                      key={edge.key}
                      d={edge.d}
                      className={
                        hot
                          ? "messaging-flow-system__wire messaging-flow-system__wire--hot"
                          : "messaging-flow-system__wire"
                      }
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  );
                })}
                {!reduced && fanHot ? (
                  <path
                    d={FAN_EDGES[activePath].d}
                    className="messaging-flow-system__wire-pulse"
                    strokeLinecap="round"
                    pathLength={1}
                  />
                ) : null}
              </svg>
            </div>

            <div className="messaging-flow-system__paths">
              {PATHS.map((path, index) => {
                const live = index === activePath;
                return (
                  <div
                    key={path.key}
                    className="messaging-flow-system__lane"
                    aria-label={t(`branches.${path.key}.label`)}
                  >
                    <FlowNodeCard
                      Icon={path.a.Icon}
                      kind={t(`outputs.${path.a.id}.kind`)}
                      title={t(`outputs.${path.a.id}.title`)}
                      type={path.a.type}
                      tone={path.a.tone}
                      active={live && activeStep === "a"}
                      dimmed={!live}
                      handle="both"
                    />
                    <Connector
                      hot={live && laneHot}
                      pulse={!reduced && live && activeStep === "b"}
                    />
                    <FlowNodeCard
                      Icon={path.b.Icon}
                      kind={t(`outputs.${path.b.id}.kind`)}
                      title={t(`outputs.${path.b.id}.title`)}
                      type={path.b.type}
                      tone={path.b.tone}
                      active={live && activeStep === "b"}
                      dimmed={!live}
                      handle="top"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Connector({ hot, pulse }: { hot?: boolean; pulse?: boolean }) {
  return (
    <div
      className={
        hot
          ? "messaging-flow-system__connector messaging-flow-system__connector--hot"
          : "messaging-flow-system__connector"
      }
      aria-hidden="true"
    >
      <span className="messaging-flow-system__connector-line" />
      {pulse ? (
        <span className="messaging-flow-system__connector-pulse" />
      ) : null}
    </div>
  );
}

function FlowNodeCard({
  Icon,
  kind,
  title,
  type,
  tone,
  active,
  dimmed,
  variant = "default",
  handle,
}: {
  Icon: NodeIcon;
  kind: string;
  title: string;
  type: string;
  tone: string;
  active?: boolean;
  dimmed?: boolean;
  variant?: "default" | "start" | "condition";
  handle?: "top" | "bottom" | "both";
}) {
  return (
    <div
      className={[
        "messaging-flow-system__node",
        variant === "start" ? "messaging-flow-system__node--start" : "",
        variant === "condition" ? "messaging-flow-system__node--condition" : "",
        active ? "messaging-flow-system__node--active" : "",
        dimmed ? "messaging-flow-system__node--dimmed" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      data-tone={tone}
      data-active={active ? "true" : undefined}
    >
      {(handle === "top" || handle === "both") && (
        <span
          className="messaging-flow-system__handle messaging-flow-system__handle--top"
          aria-hidden="true"
        />
      )}
      <div className="messaging-flow-system__node-top">
        <span className="messaging-flow-system__node-icon" aria-hidden="true">
          <Icon className="size-3.5" />
        </span>
        <span className="messaging-flow-system__node-kind">{kind}</span>
        <span className="messaging-flow-system__node-pulse" aria-hidden="true" />
      </div>
      <p className="messaging-flow-system__node-title">{title}</p>
      <span className="messaging-flow-system__node-type">{type}</span>
      {(handle === "bottom" || handle === "both") && (
        <span
          className="messaging-flow-system__handle messaging-flow-system__handle--bottom"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
