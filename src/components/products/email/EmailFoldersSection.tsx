"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
} from "react";
import Image from "next/image";
import {
  FolderKanbanIcon,
  FolderOpenIcon,
  GitBranchIcon,
  GlobeIcon,
  InboxIcon,
  MailIcon,
  ReceiptTextIcon,
  ServerIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TagsIcon,
  UsersIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import "./email-folders.css";

type NodeIcon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true";
}>;

type ThreadId = "orders" | "finance" | "people" | "inbox";
type SourceId = "gmail" | "outlook" | "domain" | "smtp";
type StepId = "arrive" | "classify" | "file";

const THREADS = [
  {
    id: "orders",
    source: "domain",
    FolderIcon: FolderOpenIcon,
    tone: "orders",
  },
  {
    id: "finance",
    source: "gmail",
    FolderIcon: ReceiptTextIcon,
    tone: "finance",
  },
  {
    id: "people",
    source: "outlook",
    FolderIcon: UsersIcon,
    tone: "people",
  },
  {
    id: "inbox",
    source: "smtp",
    FolderIcon: InboxIcon,
    tone: "inbox",
  },
] as const satisfies ReadonlyArray<{
  id: ThreadId;
  source: SourceId;
  FolderIcon: typeof InboxIcon;
  tone: string;
}>;

const POINTS = [
  { id: "catalog", Icon: FolderKanbanIcon, badge: "info-light" as const },
  { id: "arrival", Icon: SparklesIcon, badge: "primary-light" as const },
  { id: "custom", Icon: TagsIcon, badge: "warning-light" as const },
  { id: "hold", Icon: ShieldCheckIcon, badge: "success-light" as const },
] as const;

const STEP_ORDER: readonly StepId[] = ["arrive", "classify", "file"];

const FAN_EDGES = [
  {
    key: "orders",
    d: "M 500 8 L 500 28 L 125 28 Q 109 28 109 44 L 125 72",
  },
  {
    key: "finance",
    d: "M 500 8 L 500 28 L 375 28 Q 359 28 359 44 L 375 72",
  },
  {
    key: "people",
    d: "M 500 8 L 500 28 L 625 28 Q 641 28 641 44 L 625 72",
  },
  {
    key: "inbox",
    d: "M 500 8 L 500 28 L 875 28 Q 891 28 891 44 L 875 72",
  },
] as const;

const SOURCE_ICONS = {
  gmail: "/icons/platforms/gmail.png",
  outlook: "/icons/platforms/outlook.png",
} as const;

function SourceMark({ id }: { id: SourceId }) {
  if (id === "domain") {
    return <GlobeIcon className="size-3.5" aria-hidden="true" />;
  }

  if (id === "smtp") {
    return <ServerIcon className="size-3.5" aria-hidden="true" />;
  }

  return (
    <Image
      src={SOURCE_ICONS[id]}
      alt=""
      width={14}
      height={14}
      className="size-3.5 object-contain"
      unoptimized
    />
  );
}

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

export function EmailFoldersSection() {
  const t = useTranslations("EmailProductPage.folders");
  const reduced = usePrefersReducedMotion();
  const [pathIndex, setPathIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setStepIndex((current) => {
        if (current + 1 < STEP_ORDER.length) return current + 1;
        setPathIndex((p) => (p + 1) % THREADS.length);
        return 0;
      });
    }, 1200);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  const activePath = reduced ? 0 : pathIndex;
  const activeStep = reduced ? "file" : STEP_ORDER[stepIndex];
  const live = THREADS[activePath] ?? THREADS[0];

  const trunkHot =
    activeStep === "classify" || activeStep === "file";
  const fanHot = activeStep === "file";

  return (
    <section
      id="email-folders"
      className="ep-folders border-t border-line"
      aria-labelledby="email-folders-title"
    >
      <Container className="section">
        <header className="section-intro ep-folders__header">
          <p className="wa-section-label">
            <FolderOpenIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2
            id="email-folders-title"
            className="heading-section mt-3 text-balance"
          >
            {t("title")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div
          className="ep-folders__canvas"
          aria-label={t("canvasLabel")}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="ep-folders__canvas-bar">
            <p className="ep-folders__live">
              <span className="ep-folders__live-dot" aria-hidden="true" />
              {t("liveLabel")}
            </p>
            <p className="ep-folders__canvas-meta">
              {t("pipeline.arrive.title")}
              {" → "}
              {t("pipeline.classify.title")}
              {" → "}
              {t(`threads.${live.id}.folder`)}
            </p>
          </div>

          <div className="ep-folders__board">
            <div className="ep-folders__trunk">
              <FlowNode
                Icon={MailIcon}
                kind={t("pipeline.arrive.kind")}
                title={t(`threads.${live.id}.subject`)}
                meta={t(`sources.${live.source}`)}
                variant="start"
                active={activeStep === "arrive"}
                handle="bottom"
                leading={<SourceMark id={live.source} />}
              />

              <Connector
                hot={trunkHot}
                pulse={!reduced && activeStep === "classify"}
              />

              <FlowNode
                Icon={GitBranchIcon}
                kind={t("pipeline.classify.kind")}
                title={t("pipeline.classify.title")}
                meta={
                  activeStep === "arrive"
                    ? t("reading")
                    : t("pipeline.classify.meta")
                }
                variant="classify"
                active={activeStep === "classify"}
                handle="both"
              />
            </div>

            <div className="ep-folders__fan-mobile">
              <Connector hot={fanHot} pulse={!reduced && activeStep === "file"} />
            </div>

            <div className="ep-folders__fan" aria-hidden="true">
              <svg
                className="ep-folders__fan-svg"
                viewBox="0 0 1000 80"
                fill="none"
                preserveAspectRatio="none"
              >
                {FAN_EDGES.map((edge, index) => {
                  const hot = fanHot && index === activePath;
                  return (
                    <path
                      key={edge.key}
                      d={edge.d}
                      className={cn(
                        "ep-folders__wire",
                        hot && "ep-folders__wire--hot",
                      )}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  );
                })}
                {!reduced && fanHot ? (
                  <path
                    d={FAN_EDGES[activePath].d}
                    className="ep-folders__wire-pulse"
                    strokeLinecap="round"
                    pathLength={1}
                  />
                ) : null}
              </svg>
            </div>

            <div
              className="ep-folders__paths"
              role="tablist"
              aria-label={t("listLabel")}
            >
              {THREADS.map((thread, index) => {
                const selected = index === activePath;
                const Icon = thread.FolderIcon;
                return (
                  <button
                    key={thread.id}
                    type="button"
                    role="tab"
                    id={`email-folder-tab-${thread.id}`}
                    aria-selected={selected}
                    className="ep-folders__lane"
                    onClick={() => {
                      setPathIndex(index);
                      setStepIndex(STEP_ORDER.indexOf("file"));
                    }}
                  >
                    <FlowNode
                      Icon={Icon}
                      kind={t(`sources.${thread.source}`)}
                      title={t(`threads.${thread.id}.folder`)}
                      meta={
                        selected && activeStep === "file"
                          ? t("filesInto")
                          : t(`threads.${thread.id}.from`)
                      }
                      tone={thread.tone}
                      active={selected && activeStep === "file"}
                      dimmed={!selected}
                      handle="top"
                    />
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        <ul className="ep-folders__points">
          {POINTS.map(({ id, Icon, badge }) => (
            <li key={id}>
              <Card className="ep-folders__point overflow-visible">
                <CardHeader className="ep-folders__point-head">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ep-folders__point-tile"
                  >
                    <Icon />
                  </IconTile>
                  <Badge variant={badge} radius="full">
                    {t(`points.${id}.badge`)}
                  </Badge>
                </CardHeader>
                <CardContent className="ep-folders__point-body">
                  <CardTitle className="ep-folders__point-title tracking-tight">
                    {t(`points.${id}.title`)}
                  </CardTitle>
                  <CardDescription className="ep-folders__point-copy">
                    {t(`points.${id}.body`)}
                  </CardDescription>
                </CardContent>
                <CardFooter className="ep-folders__point-foot">
                  <span>{t(`points.${id}.footer`)}</span>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>

        <p className="sr-only" aria-live="polite">
          {t(`status.${live.id}`)}
        </p>
      </Container>
    </section>
  );
}

function Connector({ hot, pulse }: { hot?: boolean; pulse?: boolean }) {
  return (
    <div
      className={cn(
        "ep-folders__connector",
        hot && "ep-folders__connector--hot",
      )}
      aria-hidden="true"
    >
      <span className="ep-folders__connector-line" />
      {pulse ? <span className="ep-folders__connector-pulse" /> : null}
    </div>
  );
}

function FlowNode({
  Icon,
  kind,
  title,
  meta,
  tone,
  active,
  dimmed,
  variant = "default",
  handle,
  leading,
}: {
  Icon: NodeIcon;
  kind: string;
  title: string;
  meta: string;
  tone?: string;
  active?: boolean;
  dimmed?: boolean;
  variant?: "default" | "start" | "classify";
  handle?: "top" | "bottom" | "both";
  leading?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "ep-folders__node",
        variant === "start" && "ep-folders__node--start",
        variant === "classify" && "ep-folders__node--classify",
        active && "ep-folders__node--active",
        dimmed && "ep-folders__node--dimmed",
      )}
      data-tone={tone}
      data-active={active ? "true" : undefined}
    >
      {(handle === "top" || handle === "both") && (
        <span
          className="ep-folders__handle ep-folders__handle--top"
          aria-hidden="true"
        />
      )}
      <div className="ep-folders__node-top">
        <span className="ep-folders__node-icon" aria-hidden="true">
          {leading ?? <Icon className="size-3.5" />}
        </span>
        <span className="ep-folders__node-kind">{kind}</span>
        <span className="ep-folders__node-pulse" aria-hidden="true" />
      </div>
      <p className="ep-folders__node-title">{title}</p>
      <span className="ep-folders__node-meta">{meta}</span>
      {(handle === "bottom" || handle === "both") && (
        <span
          className="ep-folders__handle ep-folders__handle--bottom"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
