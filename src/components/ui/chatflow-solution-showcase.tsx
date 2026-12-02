"use client";

import React, { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDaysIcon,
  Flag,
  MessageCircleIcon,
  ShoppingBagIcon,
  SparklesIcon,
  UtensilsCrossedIcon,
  MegaphoneIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ShowcaseTheme = "auto" | "light" | "dark";
export type ChatflowToolId =
  | "ecommerce"
  | "booking"
  | "lead"
  | "restaurant"
  | "education"
  | "travel"
  | "whatsapp"
  | "instagram"
  | "messenger"
  | "telegram"
  | "webchat"
  | "sms";
export type FeatureCardId = "trigger" | "lookup" | "reply";

export interface FlowMetricItem {
  id: string;
  label: string;
  value: number | string;
  color: string;
}

export interface LookupStatusItem {
  id: string;
  label: string;
  count: number;
  percent: number;
  color: string;
}

export interface ChatflowToolNode {
  id: ChatflowToolId;
  label: string;
  Icon: LucideIcon;
  accent: string;
}

export interface ChatflowStepCopy {
  title: string;
  body: string;
}

export interface ChatflowSimCopy {
  user: string;
  bot: string;
  btn1: string;
  btn2: string;
}

export interface ChatflowSolutionShowcaseProps
  extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  hubLabel?: string;
  animateBeams?: boolean;
  theme?: ShowcaseTheme;
  tools?: ChatflowToolNode[];
  activeTool?: ChatflowToolId | null;
  onToolSelect?: (tool: ChatflowToolId | null) => void;
  triggerCopy?: ChatflowStepCopy;
  lookupCopy?: ChatflowStepCopy;
  replyCopy?: ChatflowStepCopy;
  sim?: ChatflowSimCopy;
  flowMetrics?: FlowMetricItem[];
  lookupStatuses?: LookupStatusItem[];
  matchedIntent?: string;
  responseMs?: string;
  liveLabel?: string;
  previewTime?: string;
  labels?: {
    flowHealth?: string;
    matchedIntent?: string;
    avgReply?: string;
    priority?: string;
    assignee?: string;
    lookupSteps?: string;
    preview?: string;
    autoResolve?: string;
    autoResolveHint?: string;
    priorityMedium?: string;
    priorityHigh?: string;
  };
  headingId?: string;
}

const DEFAULT_TOOLS: ChatflowToolNode[] = [
  {
    id: "ecommerce",
    label: "Orders",
    Icon: ShoppingBagIcon,
    accent: "var(--cf-primary)",
  },
  {
    id: "booking",
    label: "Booking",
    Icon: CalendarDaysIcon,
    accent: "var(--cf-tertiary)",
  },
  { id: "lead", label: "Leads", Icon: MegaphoneIcon, accent: "var(--cf-quaternary)" },
  {
    id: "restaurant",
    label: "Menu",
    Icon: UtensilsCrossedIcon,
    accent: "var(--cf-secondary)",
  },
];

const DEFAULT_FLOW_METRICS: FlowMetricItem[] = [
  { id: "matched", label: "Matched", value: 94, color: "var(--cf-primary)" },
  { id: "routed", label: "Routed", value: 71, color: "var(--cf-secondary)" },
  { id: "auto", label: "Auto-reply", value: 58, color: "var(--cf-tertiary)" },
  { id: "handoff", label: "Handoff", value: 12, color: "var(--cf-deep)" },
];

const DEFAULT_LOOKUP: LookupStatusItem[] = [
  {
    id: "crm",
    label: "CRM check",
    count: 8,
    percent: 92,
    color: "var(--cf-primary)",
  },
  {
    id: "stock",
    label: "Live inventory",
    count: 12,
    percent: 78,
    color: "var(--cf-tertiary)",
  },
  {
    id: "policy",
    label: "Policy rules",
    count: 5,
    percent: 64,
    color: "var(--cf-secondary)",
  },
  {
    id: "queue",
    label: "Agent queue",
    count: 3,
    percent: 41,
    color: "var(--cf-deep)",
  },
];

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function HubEmblem() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="10.2" y="2.2" width="3.6" height="3.6" rx="1" fill="#FFFFFF" />
      <rect x="10.2" y="18.2" width="3.6" height="3.6" rx="1" fill="#FFFFFF" />
      <rect x="2.2" y="10.2" width="3.6" height="3.6" rx="1" fill="#FFFFFF" />
      <rect x="18.2" y="10.2" width="3.6" height="3.6" rx="1" fill="#FFFFFF" />
      <rect
        x="4.8"
        y="4.8"
        width="3.4"
        height="3.4"
        rx="1"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <rect
        x="15.8"
        y="4.8"
        width="3.4"
        height="3.4"
        rx="1"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <rect
        x="4.8"
        y="15.8"
        width="3.4"
        height="3.4"
        rx="1"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
      <rect
        x="15.8"
        y="15.8"
        width="3.4"
        height="3.4"
        rx="1"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
    </svg>
  );
}

function TriggerIcon({ className }: { className?: string }) {
  return (
    <MessageCircleIcon className={cn("h-[17px] w-[17px] shrink-0", className)} />
  );
}

function LookupIcon({ className }: { className?: string }) {
  return (
    <SparklesIcon className={cn("h-[17px] w-[17px] shrink-0", className)} />
  );
}

function ReplyIcon({ className }: { className?: string }) {
  return <Flag className={cn("h-[16px] w-[16px] shrink-0", className)} />;
}

function MiniAvatar({
  initials,
  gradient,
}: {
  initials: string;
  gradient: string;
}) {
  return (
    <span
      className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full text-[7px] font-semibold text-white shadow-sm ring-[1.5px] ring-white dark:ring-zinc-900"
      style={{ background: gradient }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

function ToolMark({
  tool,
}: {
  tool: ChatflowToolNode;
}) {
  const Icon = tool.Icon;
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <span
        className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-white shadow-sm"
        style={{ background: tool.accent }}
        aria-hidden
      >
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.02em] leading-none">
        {tool.label}
      </span>
    </span>
  );
}

export const ChatflowSolutionShowcase = React.forwardRef<
  HTMLElement,
  ChatflowSolutionShowcaseProps
>(function ChatflowSolutionShowcase(
  {
    eyebrow,
    heading,
    subtitle,
    hubLabel = "Chatflow",
    animateBeams = true,
    theme = "auto",
    tools = DEFAULT_TOOLS,
    activeTool: controlledTool,
    onToolSelect,
    triggerCopy = {
      title: "Intent & keyword capture",
      body: "Detect what the customer wants the moment they write — order, booking, lead, or menu.",
    },
    lookupCopy = {
      title: "Live system lookup",
      body: "Pull order status, calendar slots, CRM fields, or inventory before the next reply.",
    },
    replyCopy = {
      title: "Reply or agent handoff",
      body: "Send button replies instantly, or route unresolved chats to the right teammate.",
    },
    sim = {
      user: "Where is my order #4829?",
      bot: "Order #4829 is out for delivery — estimated before 17:00 today.",
      btn1: "Tracking link",
      btn2: "Start a return",
    },
    flowMetrics = DEFAULT_FLOW_METRICS,
    lookupStatuses = DEFAULT_LOOKUP,
    matchedIntent = "shipping_status",
    responseMs = "0.8s",
    liveLabel = "Live",
    previewTime = "14:22",
    labels: labelsProp,
    headingId,
    className,
    ...rest
  },
  ref,
) {
  const uid = useId().replace(/:/g, "");
  const titleId = headingId ?? `${uid}-heading`;
  const labels = {
    flowHealth: "Flow health",
    matchedIntent: "Matched intent",
    avgReply: "Avg reply",
    priority: "Priority",
    assignee: "Assignee",
    lookupSteps: "Lookup steps",
    preview: "WhatsApp preview",
    autoResolve: "Auto resolve",
    autoResolveHint: "without agent handoff",
    priorityMedium: "Medium",
    priorityHigh: "High",
    ...labelsProp,
  };
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animateBeams && !prefersReducedMotion;

  const leftTools = tools.slice(0, 2);
  const rightTools = tools.slice(2, 4);

  const [internalTool, setInternalTool] = useState<ChatflowToolId | null>(
    tools[0]?.id ?? null,
  );
  const [hoveredTool, setHoveredTool] = useState<ChatflowToolId | null>(null);
  const [hoveredCard, setHoveredCard] = useState<FeatureCardId | null>(null);
  const [hoveredMetricId, setHoveredMetricId] = useState<string | null>(null);
  const [hoveredStatusId, setHoveredStatusId] = useState<string | null>(null);

  const selectedTool =
    controlledTool !== undefined ? controlledTool : internalTool;
  const activeHighlightTool = hoveredTool ?? selectedTool;

  const handleToolClick = (tool: ChatflowToolId) => {
    const next = selectedTool === tool ? null : tool;
    if (controlledTool === undefined) {
      setInternalTool(next);
    }
    onToolSelect?.(next);
  };

  const numericMetrics = flowMetrics.filter(
    (m) => typeof m.value === "number",
  ) as Array<FlowMetricItem & { value: number }>;
  const totalUsage = Math.max(
    1,
    numericMetrics.reduce((acc, item) => acc + Math.max(0, item.value), 0),
  );

  const headingLines = heading ? heading.split("\n") : [];
  const showHeader = Boolean(eyebrow || heading || subtitle);

  const isForcedDark = theme === "dark";
  const isForcedLight = theme === "light";

  const themeClass = (lightCls: string, darkCls: string, autoDarkCls: string) => {
    if (isForcedDark) return darkCls;
    if (isForcedLight) return lightCls;
    return `${lightCls} ${autoDarkCls}`;
  };

  const lineStrokeClass = themeClass(
    "stroke-[var(--color-line,#bddbc8)]",
    "stroke-zinc-700/80",
    "dark:stroke-zinc-700/80",
  );
  const activeLineStrokeClass = themeClass(
    "stroke-[var(--cf-deep)]",
    "stroke-zinc-200",
    "dark:stroke-zinc-200",
  );
  const nodeFillClass = themeClass(
    "fill-white stroke-[var(--color-line,#bddbc8)]",
    "fill-zinc-900 stroke-zinc-600",
    "dark:fill-zinc-900 dark:stroke-zinc-600",
  );

  const toolCardBase = cn(
    "group relative z-10 flex h-[54px] w-full items-center justify-center rounded-[12px] border px-4 transition-colors transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
    themeClass(
      "bg-white border-[var(--color-line-subtle,#daece0)] text-[var(--color-ink,#133a2b)] shadow-[0_4px_14px_-4px_var(--cf-shadow)] hover:border-[var(--color-line,#e2e8f0)] hover:shadow-[0_8px_20px_-6px_var(--cf-shadow)] focus-visible:ring-[var(--cf-secondary)]",
      "bg-zinc-900/95 border-zinc-800 text-zinc-100 shadow-[0_4px_16px_-4px_rgba(0,0,0,0.45)] hover:border-zinc-700 focus-visible:ring-zinc-200",
      "dark:bg-zinc-900/95 dark:border-zinc-800 dark:text-zinc-100 dark:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.45)] dark:hover:border-zinc-700 dark:focus-visible:ring-zinc-200",
    ),
  );

  const toolCardSelected = themeClass(
    "border-[var(--cf-secondary)]/40 ring-2 ring-[var(--cf-primary)]/20 shadow-[0_10px_24px_-8px_var(--cf-shadow)]",
    "border-zinc-400/50 ring-2 ring-white/10 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)]",
    "dark:border-zinc-400/50 dark:ring-white/10 dark:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)]",
  );

  const getMeshStyle = (rgba: string): React.CSSProperties => ({
    backgroundImage: `linear-gradient(to right, ${rgba} 1px, transparent 1px), linear-gradient(to bottom, ${rgba} 1px, transparent 1px)`,
    backgroundSize: "5px 5px",
    maskImage:
      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 30%, rgba(0,0,0,0.95) 100%)",
    WebkitMaskImage:
      "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.35) 30%, rgba(0,0,0,0.95) 100%)",
  });

  const revealInitial = (y = 16, x = 0, scale = 1) =>
    prefersReducedMotion ? false : { opacity: 0, y, x, scale };
  const revealAnimate = { opacity: 1, y: 0, x: 0, scale: 1 };
  const pathRevealInitial = prefersReducedMotion
    ? false
    : { pathLength: 0, opacity: 0 };
  const pathRevealAnimate = { pathLength: 1, opacity: 1 };

  const leftTop = leftTools[0]?.id;
  const leftBottom = leftTools[1]?.id;
  const rightTop = rightTools[0]?.id;
  const rightBottom = rightTools[1]?.id;

  return (
    <section
      ref={ref}
      aria-labelledby={showHeader ? titleId : undefined}
      className={cn(
        "relative w-full overflow-hidden rounded-[28px] border px-5 py-10 transition-colors duration-200 sm:px-9 sm:py-12 lg:px-14 lg:py-14",
        themeClass(
          "bg-[var(--color-surface-muted,#f5fcf7)] border-[var(--color-line,#bddbc8)] text-[var(--color-ink,#133a2b)] shadow-[0_18px_50px_-24px_var(--cf-shadow)]",
          "bg-[#101014] border-zinc-800/90 text-zinc-100 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]",
          "dark:bg-[#101014] dark:border-zinc-800/90 dark:text-zinc-100 dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]",
        ),
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px",
          themeClass(
            "bg-gradient-to-r from-transparent via-white to-transparent",
            "bg-gradient-to-r from-transparent via-white/15 to-transparent",
            "dark:bg-gradient-to-r dark:from-transparent dark:via-white/15 dark:to-transparent",
          ),
        )}
      />

      {showHeader ? (
        <header className="mx-auto flex max-w-[660px] flex-col items-center text-center">
          {eyebrow ? (
            <motion.div
              initial={revealInitial(10, 0, 0.94)}
              animate={revealAnimate}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em]",
                themeClass(
                  "bg-white border-[var(--color-line-subtle,#daece0)] text-[var(--color-ink-subtle,#3c6251)] shadow-[0_2px_8px_rgba(6,73,54,0.06)]",
                  "bg-zinc-900 border-zinc-800 text-zinc-300 shadow-[0_2px_8px_rgba(0,0,0,0.3)]",
                  "dark:bg-zinc-900 dark:border-zinc-800 dark:text-zinc-300 dark:shadow-[0_2px_8px_rgba(0,0,0,0.3)]",
                ),
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex h-3 w-3 items-center justify-center rounded-full",
                  themeClass("bg-[var(--color-surface-subtle,#e7f6ec)]", "bg-zinc-800", "dark:bg-zinc-800"),
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    themeClass(
                      "bg-[var(--cf-primary)]",
                      "bg-[var(--cf-primary)]",
                      "dark:bg-[var(--cf-primary)]",
                    ),
                  )}
                />
              </span>
              <span>{eyebrow}</span>
            </motion.div>
          ) : null}

          {heading ? (
            <h2
              id={titleId}
              className={cn(
                "mt-4 text-[28px] font-medium leading-[1.12] tracking-[-0.032em] sm:text-[38px] lg:text-[44px]",
                themeClass("text-[var(--color-ink,#133a2b)]", "text-zinc-50", "dark:text-zinc-50"),
              )}
            >
              {headingLines.map((line, idx) => (
                <motion.span
                  key={idx}
                  className="block"
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, y: 16, filter: "blur(6px)" }
                  }
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{
                    duration: 0.55,
                    delay: 0.08 + idx * 0.08,
                    ease: SMOOTH_EASE,
                  }}
                >
                  {line}
                </motion.span>
              ))}
            </h2>
          ) : null}

          {subtitle ? (
            <motion.p
              initial={revealInitial(12)}
              animate={revealAnimate}
              transition={{ duration: 0.5, delay: 0.22, ease: SMOOTH_EASE }}
              className={cn(
                "mt-3.5 max-w-[440px] text-[13.5px] leading-[1.52] sm:text-[14.5px]",
                themeClass(
                  "text-[var(--color-ink-muted,#355a49)]",
                  "text-zinc-400",
                  "dark:text-zinc-400",
                ),
              )}
            >
              {subtitle}
            </motion.p>
          ) : null}
        </header>
      ) : null}

      <div className={cn("relative", showHeader && "mt-9 sm:mt-11")}>
        <svg
          aria-hidden="true"
          viewBox="0 0 948 214"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-[214px] w-full md:block"
        >
          <motion.path
            d="M 184 27 L 250 27 Q 264 27 264 41 L 264 68"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.55, delay: 0.36, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              activeHighlightTool === leftTop
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={activeHighlightTool === leftTop ? 1.5 : 1.15}
          />
          <motion.path
            d="M 184 109 L 250 109 Q 264 109 264 95 L 264 68"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.55, delay: 0.42, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              activeHighlightTool === leftBottom
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={activeHighlightTool === leftBottom ? 1.5 : 1.15}
          />
          <motion.path
            d="M 264 68 L 362 68"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.4, delay: 0.5, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              activeHighlightTool === leftTop ||
                activeHighlightTool === leftBottom
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={
              activeHighlightTool === leftTop ||
              activeHighlightTool === leftBottom
                ? 1.5
                : 1.15
            }
          />
          <motion.path
            d="M 764 27 L 698 27 Q 684 27 684 41 L 684 68"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.55, delay: 0.36, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              activeHighlightTool === rightTop
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={activeHighlightTool === rightTop ? 1.5 : 1.15}
          />
          <motion.path
            d="M 764 109 L 698 109 Q 684 109 684 95 L 684 68"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.55, delay: 0.42, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              activeHighlightTool === rightBottom
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={activeHighlightTool === rightBottom ? 1.5 : 1.15}
          />
          <motion.path
            d="M 684 68 L 586 68"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.4, delay: 0.5, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              activeHighlightTool === rightTop ||
                activeHighlightTool === rightBottom
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={
              activeHighlightTool === rightTop ||
              activeHighlightTool === rightBottom
                ? 1.5
                : 1.15
            }
          />
          <motion.path
            d="M 474 106 L 474 166"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.4, delay: 0.52, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              hoveredCard || activeHighlightTool
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={hoveredCard || activeHighlightTool ? 1.4 : 1.15}
          />
          <motion.path
            d="M 474 166 L 166 166 Q 152 166 152 180 L 152 214"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.55, delay: 0.6, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              hoveredCard === "trigger"
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={hoveredCard === "trigger" ? 1.5 : 1.15}
          />
          <motion.path
            d="M 474 166 L 474 214"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.4, delay: 0.62, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              hoveredCard === "lookup"
                ? activeLineStrokeClass
                : lineStrokeClass,
            )}
            strokeWidth={hoveredCard === "lookup" ? 1.5 : 1.15}
          />
          <motion.path
            d="M 474 166 L 782 166 Q 796 166 796 180 L 796 214"
            initial={pathRevealInitial}
            animate={pathRevealAnimate}
            transition={{ duration: 0.55, delay: 0.6, ease: SMOOTH_EASE }}
            className={cn(
              "transition-colors duration-200",
              hoveredCard === "reply" ? activeLineStrokeClass : lineStrokeClass,
            )}
            strokeWidth={hoveredCard === "reply" ? 1.5 : 1.15}
          />

          {shouldAnimate ? (
            <>
              <motion.path
                d="M 184 27 L 250 27 Q 264 27 264 41 L 264 68 L 362 68"
                stroke="var(--cf-primary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 1.1,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d="M 184 109 L 250 109 Q 264 109 264 95 L 264 68 L 362 68"
                stroke="var(--cf-tertiary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 2.0,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d="M 764 27 L 698 27 Q 684 27 684 41 L 684 68 L 586 68"
                stroke="var(--cf-quaternary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 1.55,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d="M 764 109 L 698 109 Q 684 109 684 95 L 684 68 L 586 68"
                stroke="var(--cf-secondary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.16, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.9, 0.9, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 2.45,
                  repeat: Infinity,
                  repeatDelay: 1.4,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d="M 474 106 L 474 166 L 166 166 Q 152 166 152 180 L 152 214"
                stroke="var(--cf-primary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.85, 0.85, 0],
                }}
                transition={{
                  duration: 2.4,
                  delay: 2.9,
                  repeat: Infinity,
                  repeatDelay: 1.8,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d="M 474 106 L 474 214"
                stroke="var(--cf-secondary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.24, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.85, 0.85, 0],
                }}
                transition={{
                  duration: 1.8,
                  delay: 3.1,
                  repeat: Infinity,
                  repeatDelay: 2.4,
                  ease: "easeInOut",
                }}
              />
              <motion.path
                d="M 474 106 L 474 166 L 782 166 Q 796 166 796 180 L 796 214"
                stroke="var(--cf-deep)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={{ pathLength: 0.14, pathOffset: 0, opacity: 0 }}
                animate={{
                  pathOffset: [0, 1],
                  opacity: [0, 0.85, 0.85, 0],
                }}
                transition={{
                  duration: 2.4,
                  delay: 3.3,
                  repeat: Infinity,
                  repeatDelay: 1.8,
                  ease: "easeInOut",
                }}
              />
            </>
          ) : null}

          <motion.circle
            cx="264"
            cy="68"
            r="3"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.56, ease: SMOOTH_EASE }}
            className={nodeFillClass}
            strokeWidth="1.2"
          />
          <motion.circle
            cx="684"
            cy="68"
            r="3"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.56, ease: SMOOTH_EASE }}
            className={nodeFillClass}
            strokeWidth="1.2"
          />
          <motion.circle
            cx="474"
            cy="166"
            r="3"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.62, ease: SMOOTH_EASE }}
            className={nodeFillClass}
            strokeWidth="1.2"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 items-center gap-4 md:h-[136px] md:grid-cols-[184px_1fr_184px] md:gap-0">
          <div className="grid grid-cols-2 gap-3 md:flex md:flex-col md:justify-between md:gap-7">
            {leftTools.map((tool, idx) => (
              <motion.div
                key={tool.id}
                initial={revealInitial(0, -18)}
                animate={revealAnimate}
                transition={{
                  duration: 0.48,
                  delay: 0.3 + idx * 0.08,
                  ease: SMOOTH_EASE,
                }}
              >
                <button
                  type="button"
                  aria-pressed={selectedTool === tool.id}
                  onClick={() => handleToolClick(tool.id)}
                  onMouseEnter={() => setHoveredTool(tool.id)}
                  onMouseLeave={() => setHoveredTool(null)}
                  className={cn(
                    toolCardBase,
                    selectedTool === tool.id && toolCardSelected,
                  )}
                >
                  <ToolMark tool={tool} />
                </button>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center py-2 md:py-0">
            <motion.div
              initial={revealInitial(8, 0, 0.9)}
              animate={revealAnimate}
              transition={{ duration: 0.5, delay: 0.24, ease: SMOOTH_EASE }}
            >
              <motion.div
                animate={
                  activeHighlightTool && !prefersReducedMotion
                    ? { scale: 1.02 }
                    : { scale: 1 }
                }
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                className={cn(
                  "rounded-full border p-[6px] transition-shadow duration-300",
                  themeClass(
                    "bg-white/95 border-white shadow-[0_18px_36px_-8px_var(--cf-shadow),0_4px_12px_-2px_var(--cf-shadow)]",
                    "bg-zinc-800/80 border-zinc-700/80 shadow-[0_18px_36px_-8px_rgba(0,0,0,0.75)]",
                    "dark:bg-zinc-800/80 dark:border-zinc-700/80 dark:shadow-[0_18px_36px_-8px_rgba(0,0,0,0.75)]",
                  ),
                )}
              >
                <div
                  className={cn(
                    "cf-hub-face flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-white",
                    "shadow-[inset_0_1px_1px_rgba(255,255,255,0.25),inset_0_-2px_5px_rgba(0,0,0,0.55)]",
                  )}
                >
                  <HubEmblem />
                  <span className="text-[19px] font-medium leading-none tracking-[-0.025em]">
                    {hubLabel}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:flex md:flex-col md:justify-between md:gap-7">
            {rightTools.map((tool, idx) => (
              <motion.div
                key={tool.id}
                initial={revealInitial(0, 18)}
                animate={revealAnimate}
                transition={{
                  duration: 0.48,
                  delay: 0.3 + idx * 0.08,
                  ease: SMOOTH_EASE,
                }}
              >
                <button
                  type="button"
                  aria-pressed={selectedTool === tool.id}
                  onClick={() => handleToolClick(tool.id)}
                  onMouseEnter={() => setHoveredTool(tool.id)}
                  onMouseLeave={() => setHoveredTool(null)}
                  className={cn(
                    toolCardBase,
                    selectedTool === tool.id && toolCardSelected,
                  )}
                >
                  <ToolMark tool={tool} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:mt-[78px] md:grid-cols-3">
          {/* Card 1 — Trigger */}
          <motion.article
            initial={revealInitial(26, 0, 0.98)}
            animate={revealAnimate}
            transition={{ duration: 0.58, delay: 0.5, ease: SMOOTH_EASE }}
            onMouseEnter={() => setHoveredCard("trigger")}
            onMouseLeave={() => setHoveredCard(null)}
            className={cn(
              "cf-card--trigger group relative flex h-[368px] flex-col overflow-hidden rounded-[20px] border-[3px] transition-shadow duration-300",
              themeClass(
                "border-white shadow-[0_10px_28px_-10px_var(--cf-shadow)] hover:shadow-[0_16px_36px_-12px_var(--cf-shadow)]",
                "border-zinc-800/90 bg-gradient-to-b from-[#231B2E] via-[#1D1726] to-[#181320] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]",
                "dark:border-zinc-800/90 dark:bg-gradient-to-b dark:from-[#231B2E] dark:via-[#1D1726] dark:to-[#181320] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]",
              ),
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={getMeshStyle("var(--cf-mesh-1)")}
            />
            <div className="relative z-10 px-6 pt-6">
              <div className="flex items-center gap-2">
                <TriggerIcon
                  className={themeClass(
                    "text-[var(--cf-deep)]",
                    "text-zinc-200",
                    "dark:text-zinc-200",
                  )}
                />
                <h3
                  className={cn(
                    "text-[16px] font-semibold tracking-[-0.02em]",
                    themeClass(
                      "text-[var(--color-ink,#133a2b)]",
                      "text-zinc-50",
                      "dark:text-zinc-50",
                    ),
                  )}
                >
                  {triggerCopy.title}
                </h3>
              </div>
              <p
                className={cn(
                  "mt-2 text-[12.5px] leading-[1.48]",
                  themeClass(
                    "text-[var(--color-ink-muted,#355a49)]",
                    "text-zinc-400",
                    "dark:text-zinc-400",
                  ),
                )}
              >
                {triggerCopy.body}
              </p>
            </div>

            <div className="relative z-10 mt-auto h-[232px] w-full">
              <div
                className={cn(
                  "absolute bottom-6 left-7 right-[-22px] z-10 rounded-[16px] border p-[4px]",
                  themeClass(
                    "bg-white/45 border-white/80 shadow-[0_12px_28px_-10px_var(--cf-shadow)]",
                    "bg-zinc-800/40 border-zinc-700/60 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.5)]",
                    "dark:bg-zinc-800/40 dark:border-zinc-700/60 dark:shadow-[0_12px_28px_-10px_rgba(0,0,0,0.5)]",
                  ),
                )}
              >
                <div
                  className={cn(
                    "rounded-[12px] border px-4 py-4",
                    themeClass(
                      "bg-white/95 border-[var(--color-line-subtle,#daece0)]",
                      "bg-zinc-900/95 border-zinc-800",
                      "dark:bg-zinc-900/95 dark:border-zinc-800",
                    ),
                  )}
                >
                  <div
                    className={cn(
                      "text-[11px] font-medium",
                      themeClass(
                        "text-[var(--color-ink-subtle,#3c6251)]",
                        "text-zinc-300",
                        "dark:text-zinc-300",
                      ),
                    )}
                  >
                    {labels.flowHealth}
                  </div>
                  <motion.div
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.72,
                      ease: SMOOTH_EASE,
                    }}
                    style={{ transformOrigin: "left center" }}
                    className={cn(
                      "isolate mt-3 flex h-[17px] w-full overflow-hidden rounded-[4px]",
                      themeClass(
                        "bg-[var(--color-surface-subtle,#e7f6ec)]",
                        "bg-zinc-800",
                        "dark:bg-zinc-800",
                      ),
                    )}
                  >
                    {numericMetrics.map((seg, idx) => {
                      const widthPct =
                        (Math.max(0, seg.value) / totalUsage) * 100;
                      const dimmed =
                        hoveredMetricId !== null && hoveredMetricId !== seg.id;
                      return (
                        <div
                          key={seg.id}
                          onMouseEnter={() => setHoveredMetricId(seg.id)}
                          onMouseLeave={() => setHoveredMetricId(null)}
                          style={{
                            width: `${widthPct}%`,
                            backgroundColor: seg.color,
                          }}
                          className={cn(
                            "relative h-full cursor-pointer transition-opacity duration-200",
                            idx === 0 && "z-20 rounded-r-full",
                            idx === 1 && "-ml-2 pl-2 z-10",
                            dimmed ? "opacity-35" : "opacity-100",
                          )}
                          title={`${seg.label}: ${seg.value}`}
                        />
                      );
                    })}
                  </motion.div>
                  <div className="mt-4 grid grid-cols-4 gap-2 pr-6">
                    {flowMetrics.map((metric) => {
                      const active = hoveredMetricId === metric.id;
                      return (
                        <div
                          key={metric.id}
                          onMouseEnter={() => setHoveredMetricId(metric.id)}
                          onMouseLeave={() => setHoveredMetricId(null)}
                          className="cursor-pointer"
                        >
                          <div
                            className={cn(
                              "text-[24px] font-light leading-none tracking-[-0.03em] tabular-nums transition-colors duration-200",
                              active
                                ? themeClass(
                                    "text-[var(--cf-deep)]",
                                    "text-white",
                                    "dark:text-white",
                                  )
                                : themeClass(
                                    "text-[var(--color-ink,#133a2b)]",
                                    "text-zinc-100",
                                    "dark:text-zinc-100",
                                  ),
                            )}
                          >
                            {metric.value}
                          </div>
                          <div
                            className={cn(
                              "mt-1.5 truncate text-[9.5px] leading-tight",
                              themeClass(
                                "text-[var(--color-ink-faint,#506c5d)]",
                                "text-zinc-400",
                                "dark:text-zinc-400",
                              ),
                            )}
                          >
                            {metric.label}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <motion.div
                initial={revealInitial(16, 0, 0.96)}
                animate={revealAnimate}
                transition={{ duration: 0.52, delay: 0.68, ease: SMOOTH_EASE }}
                className="absolute right-7 top-4 z-30 w-[138px]"
              >
                <div
                  className={cn(
                    "rounded-[14px] border px-4 py-3.5 backdrop-blur-xl transition-transform duration-200 group-hover:-translate-y-1",
                    themeClass(
                      "bg-white/82 border-white/95 shadow-[0_16px_36px_-8px_var(--cf-shadow)]",
                      "bg-zinc-900/88 border-zinc-700/80 shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)]",
                      "dark:bg-zinc-900/88 dark:border-zinc-700/80 dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)]",
                    ),
                  )}
                >
                  <div
                    className={cn(
                      "text-[9.5px] font-medium",
                      themeClass(
                        "text-[var(--color-ink-subtle,#3c6251)]",
                        "text-zinc-300",
                        "dark:text-zinc-300",
                      ),
                    )}
                  >
                    {labels.matchedIntent}
                  </div>
                  <div
                    className={cn(
                      "mt-1.5 truncate text-[13px] font-semibold tracking-[-0.02em]",
                      themeClass(
                        "text-[var(--color-ink,#133a2b)]",
                        "text-zinc-50",
                        "dark:text-zinc-50",
                      ),
                    )}
                  >
                    {matchedIntent}
                  </div>
                  <div
                    className={cn(
                      "mt-2 text-[9px]",
                      themeClass(
                        "text-[var(--color-ink-faint,#506c5d)]",
                        "text-zinc-400",
                        "dark:text-zinc-400",
                      ),
                    )}
                  >
                    {labels.avgReply} {responseMs}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.article>

          {/* Card 2 — Lookup */}
          <motion.article
            initial={revealInitial(26, 0, 0.98)}
            animate={revealAnimate}
            transition={{ duration: 0.58, delay: 0.6, ease: SMOOTH_EASE }}
            onMouseEnter={() => setHoveredCard("lookup")}
            onMouseLeave={() => setHoveredCard(null)}
            className={cn(
              "cf-card--lookup group relative flex h-[368px] flex-col overflow-hidden rounded-[20px] border-[3px] transition-shadow duration-300",
              themeClass(
                "border-white shadow-[0_10px_28px_-10px_var(--cf-shadow)] hover:shadow-[0_16px_36px_-12px_var(--cf-shadow)]",
                "border-zinc-800/90 bg-gradient-to-b from-[#162233] via-[#131D2B] to-[#101824] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]",
                "dark:border-zinc-800/90 dark:bg-gradient-to-b dark:from-[#162233] dark:via-[#131D2B] dark:to-[#101824] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]",
              ),
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={getMeshStyle("var(--cf-mesh-2)")}
            />
            <div className="relative z-10 px-6 pt-6">
              <div className="flex items-center gap-2">
                <LookupIcon
                  className={themeClass(
                    "text-[var(--cf-deep)]",
                    "text-zinc-200",
                    "dark:text-zinc-200",
                  )}
                />
                <h3
                  className={cn(
                    "text-[16px] font-semibold tracking-[-0.02em]",
                    themeClass(
                      "text-[var(--color-ink,#133a2b)]",
                      "text-zinc-50",
                      "dark:text-zinc-50",
                    ),
                  )}
                >
                  {lookupCopy.title}
                </h3>
              </div>
              <p
                className={cn(
                  "mt-2 text-[12.5px] leading-[1.48]",
                  themeClass(
                    "text-[var(--color-ink-muted,#355a49)]",
                    "text-zinc-400",
                    "dark:text-zinc-400",
                  ),
                )}
              >
                {lookupCopy.body}
              </p>
            </div>

            <div className="relative z-10 mt-auto h-[232px] w-full">
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 z-10 h-[154px] border-t px-4 pt-3 text-[9.5px]",
                  themeClass(
                    "bg-white/62 border-white/90 text-[var(--color-ink-muted,#355a49)]",
                    "bg-zinc-900/55 border-zinc-800/80 text-zinc-400",
                    "dark:bg-zinc-900/55 dark:border-zinc-800/80 dark:text-zinc-400",
                  ),
                )}
              >
                <div className="flex items-center justify-between text-[7.5px] font-medium uppercase tracking-[0.06em] opacity-65">
                  <span>{labels.priority}</span>
                  <span>{labels.assignee}</span>
                </div>
                <div
                  className={cn(
                    "mt-2 divide-y",
                    themeClass(
                      "divide-[var(--color-line-subtle,#daece0)]",
                      "divide-zinc-800/70",
                      "dark:divide-zinc-800/70",
                    ),
                  )}
                >
                  <div className="flex items-center justify-between py-2.5">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Flag className="h-2.5 w-2.5 fill-[var(--cf-primary)] text-[var(--cf-primary)]" />
                      {labels.priorityMedium}
                    </span>
                    <span className="flex -space-x-1.5">
                      <MiniAvatar
                        initials="AL"
                        gradient="linear-gradient(135deg, #4F86F7, #2B59C3)"
                      />
                      <MiniAvatar
                        initials="MK"
                        gradient="linear-gradient(135deg, #C07A9B, #8E4A6D)"
                      />
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <Flag className="h-2.5 w-2.5 fill-[var(--cf-deep)] text-[var(--cf-deep)]" />
                      {labels.priorityHigh}
                    </span>
                    <MiniAvatar
                      initials="SR"
                      gradient="linear-gradient(135deg, #E2856E, #B4523E)"
                    />
                  </div>
                </div>
              </div>

              <motion.div
                initial={revealInitial(16, 0, 0.96)}
                animate={revealAnimate}
                transition={{ duration: 0.52, delay: 0.78, ease: SMOOTH_EASE }}
                className="absolute left-1/2 top-2 z-30 w-[198px] -translate-x-1/2"
              >
                <div
                  className={cn(
                    "rounded-[14px] border px-4 py-3.5 backdrop-blur-md transition-transform duration-200 group-hover:-translate-y-1",
                    themeClass(
                      "bg-gradient-to-b from-white/80 via-white/94 to-white border-white shadow-[0_16px_36px_-8px_var(--cf-shadow)]",
                      "bg-zinc-900/92 border-zinc-700/80 shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)]",
                      "dark:bg-zinc-900/92 dark:border-zinc-700/80 dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)]",
                    ),
                  )}
                >
                  <div
                    className={cn(
                      "text-[11.5px] font-semibold tracking-[-0.015em]",
                      themeClass(
                        "text-[var(--color-ink,#133a2b)]",
                        "text-zinc-100",
                        "dark:text-zinc-100",
                      ),
                    )}
                  >
                    {labels.lookupSteps}
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {lookupStatuses.map((status, idx) => {
                      const isDimmed =
                        hoveredStatusId !== null &&
                        hoveredStatusId !== status.id;
                      return (
                        <div
                          key={status.id}
                          onMouseEnter={() => setHoveredStatusId(status.id)}
                          onMouseLeave={() => setHoveredStatusId(null)}
                          className={cn(
                            "cursor-pointer transition-opacity duration-150",
                            isDimmed ? "opacity-45" : "opacity-100",
                          )}
                        >
                          <div
                            className={cn(
                              "text-[9px] font-medium leading-none",
                              themeClass(
                                "text-[var(--color-ink-subtle,#3c6251)]",
                                "text-zinc-300",
                                "dark:text-zinc-300",
                              ),
                            )}
                          >
                            {status.label}
                          </div>
                          <div className="mt-1.5 flex items-center gap-2.5">
                            <div
                              className={cn(
                                "h-[4.5px] flex-1 overflow-hidden rounded-full",
                                themeClass(
                                  "bg-[var(--color-surface-subtle,#e7f6ec)]",
                                  "bg-zinc-800",
                                  "dark:bg-zinc-800",
                                ),
                              )}
                            >
                              <motion.div
                                initial={
                                  prefersReducedMotion
                                    ? { width: `${status.percent}%` }
                                    : { width: "0%" }
                                }
                                animate={{ width: `${status.percent}%` }}
                                transition={{
                                  duration: 0.7,
                                  delay: 0.85 + idx * 0.08,
                                  ease: SMOOTH_EASE,
                                }}
                                style={{ backgroundColor: status.color }}
                                className="h-full rounded-full"
                              />
                            </div>
                            <span
                              className={cn(
                                "w-4 text-right text-[8.5px] font-medium tabular-nums",
                                themeClass(
                                  "text-[var(--color-ink-faint,#506c5d)]",
                                  "text-zinc-400",
                                  "dark:text-zinc-400",
                                ),
                              )}
                            >
                              {status.count}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.article>

          {/* Card 3 — Reply / WhatsApp preview */}
          <motion.article
            initial={revealInitial(26, 0, 0.98)}
            animate={revealAnimate}
            transition={{ duration: 0.58, delay: 0.7, ease: SMOOTH_EASE }}
            onMouseEnter={() => setHoveredCard("reply")}
            onMouseLeave={() => setHoveredCard(null)}
            className={cn(
              "cf-card--reply group relative flex h-[368px] flex-col overflow-hidden rounded-[20px] border-[3px] transition-shadow duration-300",
              themeClass(
                "border-white shadow-[0_10px_28px_-10px_var(--cf-shadow)] hover:shadow-[0_16px_36px_-12px_var(--cf-shadow)]",
                "border-zinc-800/90 bg-gradient-to-b from-[#2B1F1A] via-[#241A16] to-[#1D1512] shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]",
                "dark:border-zinc-800/90 dark:bg-gradient-to-b dark:from-[#2B1F1A] dark:via-[#241A16] dark:to-[#1D1512] dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]",
              ),
            )}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={getMeshStyle("var(--cf-mesh-3)")}
            />
            <div className="relative z-10 px-6 pt-6">
              <div className="flex items-center gap-2">
                <ReplyIcon
                  className={themeClass(
                    "text-[var(--cf-deep)]",
                    "text-zinc-200",
                    "dark:text-zinc-200",
                  )}
                />
                <h3
                  className={cn(
                    "text-[16px] font-semibold tracking-[-0.02em]",
                    themeClass(
                      "text-[var(--color-ink,#133a2b)]",
                      "text-zinc-50",
                      "dark:text-zinc-50",
                    ),
                  )}
                >
                  {replyCopy.title}
                </h3>
              </div>
              <p
                className={cn(
                  "mt-2 text-[12.5px] leading-[1.48]",
                  themeClass(
                    "text-[var(--color-ink-muted,#355a49)]",
                    "text-zinc-400",
                    "dark:text-zinc-400",
                  ),
                )}
              >
                {replyCopy.body}
              </p>
            </div>

            <div className="relative z-10 mt-auto h-[232px] w-full">
              <div
                className={cn(
                  "absolute bottom-0 left-[28px] right-[-10px] top-1 z-10 rounded-tl-[18px] border-l border-t p-[4px] pb-0 pr-0",
                  themeClass(
                    "bg-white/45 border-white/85",
                    "bg-zinc-800/40 border-zinc-700/60",
                    "dark:bg-zinc-800/40 dark:border-zinc-700/60",
                  ),
                )}
              >
                <div
                  className={cn(
                    "flex h-full w-full flex-col rounded-tl-[14px] border-l border-t px-3.5 pt-3",
                    themeClass(
                      "bg-white/92 border-[var(--color-line-subtle,#daece0)]",
                      "bg-zinc-900/90 border-zinc-800",
                      "dark:bg-zinc-900/90 dark:border-zinc-800",
                    ),
                  )}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span
                      className={cn(
                        "text-[10px] font-semibold tracking-[-0.01em]",
                        themeClass(
                          "text-[var(--color-ink,#133a2b)]",
                          "text-zinc-100",
                          "dark:text-zinc-100",
                        ),
                      )}
                    >
                      {labels.preview}
                    </span>
                    <span className="rounded-full bg-[color-mix(in_srgb,var(--cf-primary)_16%,white)] px-2 py-0.5 text-[8px] font-semibold text-[var(--cf-live)]">
                      {liveLabel}
                    </span>
                  </div>

                  <div className="space-y-2 overflow-hidden pr-2">
                    <div className="ml-auto max-w-[88%] rounded-2xl rounded-br-md bg-[var(--cf-bubble-out)] px-2.5 py-1.5 text-[10px] leading-[1.35] text-[#111B21]">
                      <p>{sim.user}</p>
                      <time className="mt-0.5 block text-right text-[7.5px] text-[#667781]">
                        {previewTime}
                      </time>
                    </div>
                    <div className="mr-auto max-w-[92%] rounded-2xl rounded-bl-md bg-white px-2.5 py-1.5 text-[10px] leading-[1.35] text-[#111B21] shadow-sm ring-1 ring-black/5">
                      <p>{sim.bot}</p>
                      <time className="mt-0.5 block text-right text-[7.5px] text-[#667781]">
                        {previewTime}
                      </time>
                      <div className="mt-1.5 flex flex-col gap-1 border-t border-black/5 pt-1.5">
                        <span className="rounded-md bg-[var(--color-surface-muted,#f5fcf7)] px-2 py-1 text-center text-[9px] font-medium text-[var(--cf-secondary)]">
                          {sim.btn1}
                        </span>
                        <span className="rounded-md bg-[var(--color-surface-muted,#f5fcf7)] px-2 py-1 text-center text-[9px] font-medium text-[var(--cf-secondary)]">
                          {sim.btn2}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                initial={revealInitial(16, 0, 0.96)}
                animate={revealAnimate}
                transition={{ duration: 0.52, delay: 0.88, ease: SMOOTH_EASE }}
                className="absolute left-3 top-[28px] z-30 w-[132px]"
              >
                <div
                  className={cn(
                    "rounded-[14px] border px-3.5 py-3 backdrop-blur-xl transition-transform duration-200 group-hover:-translate-y-1",
                    themeClass(
                      "bg-white/92 border-white shadow-[0_16px_36px_-8px_var(--cf-shadow)]",
                      "bg-zinc-900/95 border-zinc-700/80 shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)]",
                      "dark:bg-zinc-900/95 dark:border-zinc-700/80 dark:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.65)]",
                    ),
                  )}
                >
                  <div
                    className={cn(
                      "text-[9.5px] font-medium",
                      themeClass(
                        "text-[var(--color-ink-subtle,#3c6251)]",
                        "text-zinc-300",
                        "dark:text-zinc-300",
                      ),
                    )}
                  >
                    {labels.autoResolve}
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span
                      className={cn(
                        "text-[28px] font-light leading-none tracking-[-0.045em] tabular-nums",
                        themeClass(
                          "text-[var(--color-ink,#133a2b)]",
                          "text-zinc-50",
                          "dark:text-zinc-50",
                        ),
                      )}
                    >
                      86
                    </span>
                    <span
                      className={cn(
                        "text-[12px]",
                        themeClass(
                          "text-[var(--color-ink-muted,#355a49)]",
                          "text-zinc-400",
                          "dark:text-zinc-400",
                        ),
                      )}
                    >
                      %
                    </span>
                  </div>
                  <div
                    className={cn(
                      "mt-2 text-[8px] leading-tight",
                      themeClass(
                        "text-[var(--color-ink-faint,#506c5d)]",
                        "text-zinc-400",
                        "dark:text-zinc-400",
                      ),
                    )}
                  >
                    {labels.autoResolveHint}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
});

ChatflowSolutionShowcase.displayName = "ChatflowSolutionShowcase";

export {
  ChatflowSolutionShowcase as component,
  ChatflowSolutionShowcase as Component,
};
export default ChatflowSolutionShowcase;
