"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { ArrowUpRight, Bot, Pause, Play, RotateCcw, Sparkles, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";
import "./inbox-theme.css";

export type InboxNamespace =
  | "PlatformInstagram"
  | "PlatformMessenger"
  | "PlatformLine"
  | "PlatformTelegram"
  | "PlatformWebchat"
  | "PlatformWhatsAppBusiness"
  | "PlatformWhatsAppPersonal"
  | "PlatformSms";

type InboxConfig = {
  titleId: string;
  /** Keep legacy page-specific hooks (ig-inbox, wa-inbox, …) */
  legacyClass: string;
  sectionId?: string;
  platform: string;
  channel: string;
  showCta?: boolean;
  ctaSource?: string;
  /** WhatsApp stores demo copy under hero.chat */
  chatFromHero?: boolean;
};

const CONFIG: Record<InboxNamespace, InboxConfig> = {
  PlatformInstagram: {
    titleId: "ig-inbox-title",
    legacyClass: "ig-inbox",
    platform: "instagram",
    channel: "Instagram",
  },
  PlatformMessenger: {
    titleId: "ms-inbox-title",
    legacyClass: "ms-inbox",
    platform: "messenger",
    channel: "Messenger",
    showCta: true,
    ctaSource: "messenger-inbox",
  },
  PlatformLine: {
    titleId: "ln-inbox-title",
    legacyClass: "ln-inbox border-t border-line",
    sectionId: "inbox",
    platform: "line",
    channel: "LINE",
  },
  PlatformTelegram: {
    titleId: "tg-inbox-title",
    legacyClass: "tg-inbox",
    platform: "telegram",
    channel: "Telegram",
  },
  PlatformWebchat: {
    titleId: "wc-inbox-title",
    legacyClass: "wc-inbox border-t border-line",
    sectionId: "inbox",
    platform: "webchat",
    channel: "Webchat",
  },
  PlatformWhatsAppBusiness: {
    titleId: "wa-biz-inbox-title",
    legacyClass: "wa-inbox",
    platform: "whatsapp-business",
    channel: "WhatsApp",
    chatFromHero: true,
  },
  PlatformWhatsAppPersonal: {
    titleId: "wa-personal-inbox-title",
    legacyClass: "wa-inbox",
    platform: "whatsapp-personal",
    channel: "WhatsApp",
    showCta: true,
    ctaSource: "whatsapp-personal-inbox",
    chatFromHero: true,
  },
  PlatformSms: {
    titleId: "sms-inbox-title",
    legacyClass: "sms-inbox border-t border-line",
    sectionId: "inbox",
    platform: "sms",
    channel: "SMS",
  },
};

type RawStep = {
  kind: string;
  text?: string;
  buttons?: string[];
};

type Step =
  | { kind: "customer" | "ai" | "agent"; text: string }
  | { kind: "typing" }
  | { kind: "transfer"; text: string }
  | { kind: "buttons"; text?: string; buttons: string[] };

type SidebarItem = {
  name: string;
  preview: string;
  platform: string;
  channel: string;
};

type Visible =
  | { id: number; type: "msg"; kind: "customer" | "ai" | "agent"; text: string }
  | { id: number; type: "transfer"; text: string }
  | { id: number; type: "typing" }
  | { id: number; type: "buttons"; text?: string; buttons: string[] };

type Fallbacks = {
  customer: string;
  ai: string;
  agent: string;
};

function readExtra(text: string, cap = 840): number {
  const len = text.trim().length;
  if (len <= 52) return 0;
  return Math.min(cap, (len - 52) * 16);
}

/** ~8–12s for a normal script. Longer copy keeps the frame up so it can be read. */
function dwell(step: Step): number {
  const text =
    step.kind === "typing"
      ? ""
      : step.kind === "buttons"
        ? `${step.text ?? ""} ${step.buttons.join(" ")}`
        : step.text;
  const extra = readExtra(text);
  switch (step.kind) {
    case "typing":
      return 640;
    case "customer":
      return 1400 + Math.min(extra, 420);
    case "ai":
      return 2360 + extra;
    case "buttons":
      return 1480 + Math.min(extra, 520);
    case "transfer":
      return 980 + Math.min(extra, 360);
    case "agent":
      return 2520 + extra;
    default:
      return 1200;
  }
}

function toInboxSteps(raw: RawStep[], transferLabel: string, fallback: Fallbacks): Step[] {
  const customers = raw.filter((step) => step.kind === "customer");
  const buttonsStep = raw.find((step) => step.kind === "buttons");
  const ai =
    raw.find((step) => step.kind === "ai") ??
    raw.find((step) => step.kind === "product_list") ??
    raw.find((step) => step.kind === "product_detail");
  const agent = raw.find((step) => step.kind === "agent");
  const transfer = raw.find((step) => step.kind === "transfer");
  const buttons = buttonsStep?.buttons?.filter(Boolean) ?? [];

  const steps: Step[] = [
    { kind: "customer", text: customers[0]?.text || fallback.customer },
    { kind: "typing" },
    {
      kind: "ai",
      text: ai?.text || buttonsStep?.text || fallback.ai,
    },
  ];

  if (buttons.length) {
    steps.push({ kind: "buttons", text: buttonsStep?.text, buttons });
    steps.push({ kind: "customer", text: buttons[0]! });
  } else if (customers[1]?.text) {
    steps.push({ kind: "customer", text: customers[1].text });
  }

  steps.push({ kind: "transfer", text: transfer?.text || transferLabel });
  steps.push({ kind: "agent", text: agent?.text || fallback.agent });
  return steps;
}

function openingVisible(steps: Step[]): Visible[] {
  const customer = steps.find((step) => step.kind === "customer");
  const text = customer && customer.kind === "customer" ? customer.text : "";
  return [{ id: 1, type: "msg", kind: "customer", text }];
}

function materialize(steps: Step[]): Visible[] {
  const visible: Visible[] = [];
  let id = 1;
  for (const step of steps) {
    if (step.kind === "typing") continue;
    if (step.kind === "customer" && visible.length === 0) {
      visible.push({ id: 1, type: "msg", kind: "customer", text: step.text });
      continue;
    }
    id += 1;
    if (step.kind === "buttons") {
      visible.push({ id, type: "buttons", text: step.text, buttons: step.buttons });
    } else if (step.kind === "transfer") {
      visible.push({ id, type: "transfer", text: step.text });
    } else if (step.kind === "customer" || step.kind === "ai" || step.kind === "agent") {
      visible.push({ id, type: "msg", kind: step.kind, text: step.text });
    }
  }
  return visible;
}

function previewOf(items: Visible[], fallback: string): string {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];
    if (!item) continue;
    if (item.type === "msg" || item.type === "transfer") return item.text;
    if (item.type === "buttons" && item.text) return item.text;
  }
  return fallback;
}

function scriptOf(steps: Step[]): string {
  return steps
    .filter((step) => step.kind !== "typing")
    .map((step) => {
      if (step.kind === "buttons") {
        const labels = step.buttons.join(", ");
        return step.text ? `${step.text} ${labels}` : labels;
      }
      return step.text;
    })
    .filter(Boolean)
    .join(" ");
}

function speakerOf(items: Visible[]): "ai" | "agent" {
  for (let index = items.length - 1; index >= 0; index -= 1) {
    const item = items[index];
    if (!item) continue;
    if (item.type === "transfer" || (item.type === "msg" && item.kind === "agent")) {
      return "agent";
    }
  }
  return "ai";
}

function chosenReply(items: Visible[]): string | null {
  const at = items.findIndex((item) => item.type === "buttons");
  if (at < 0) return null;
  for (let index = at + 1; index < items.length; index += 1) {
    const item = items[index];
    if (item?.type === "msg" && item.kind === "customer") return item.text;
  }
  return null;
}

function withActive(
  sidebar: SidebarItem[],
  name: string,
  preview: string,
  platform: string,
  channel: string,
): SidebarItem[] {
  const index = sidebar.findIndex((row) => row.name === name);
  const active: SidebarItem =
    index >= 0
      ? {
          ...sidebar[index]!,
          preview,
          platform: sidebar[index]!.platform || platform,
          channel: sidebar[index]!.channel || channel,
        }
      : { name, preview, platform, channel };
  return [active, ...sidebar.filter((_, rowIndex) => rowIndex !== index)];
}

function enterStyle(delay: string, distance: string, duration: string): CSSProperties {
  return {
    "--enter-delay": delay,
    "--enter-distance": distance,
    "--enter-dur": duration,
  } as CSSProperties;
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

type Shot = {
  runId: number;
  steps: Step[];
  visible: Visible[];
  preview: string;
};

function useInboxPlayback(steps: Step[], active: boolean, reduced: boolean) {
  const [shot, setShot] = useState<Shot | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [replyRun, setReplyRun] = useState<number | null>(null);
  const [runId, setRunId] = useState(0);
  const cursor = useRef(1);
  const idRef = useRef(1);
  const generation = useRef({ steps, runId, ready: false });

  const full = materialize(steps);
  const open = openingVisible(steps);
  const shotMatches = shot !== null && shot.runId === runId && shot.steps === steps;
  const visible = reduced ? full : shotMatches ? shot.visible : open;
  const preview = reduced ? previewOf(full, "") : shotMatches ? shot.preview : previewOf(open, "");

  useEffect(() => {
    if (reduced || !active || userPaused || steps.length === 0) return;
    const scriptChanged =
      !generation.current.ready ||
      generation.current.steps !== steps ||
      generation.current.runId !== runId;
    if (scriptChanged) {
      generation.current = { steps, runId, ready: true };
      cursor.current = 1;
      idRef.current = 1;
    }
    let alive = true;
    let timer = 0;

    const wait = (ms: number, next: () => void) => {
      timer = window.setTimeout(() => {
        if (alive) next();
      }, ms);
    };

    const publish = (nextVisible: Visible[], nextPreview: string) => {
      setShot({ runId, steps, visible: nextVisible, preview: nextPreview });
    };

    const reveal = (step: Step) => {
      const id = ++idRef.current;
      setShot((prev) => {
        const current =
          prev && prev.runId === runId && prev.steps === steps ? prev.visible : openingVisible(steps);
        const base = current.filter((item) => item.type !== "typing");
        let next: Visible[];
        let nextPreview = prev && prev.runId === runId && prev.steps === steps ? prev.preview : previewOf(base, "");
        if (step.kind === "typing") {
          next = [...current, { id, type: "typing" }];
        } else if (step.kind === "buttons") {
          next = [...base, { id, type: "buttons", text: step.text, buttons: step.buttons }];
          if (step.text) nextPreview = step.text;
        } else if (step.kind === "transfer") {
          next = [...base, { id, type: "transfer", text: step.text }];
          nextPreview = step.text;
        } else {
          next = [...base, { id, type: "msg", kind: step.kind, text: step.text }];
          nextPreview = step.text;
        }
        return { runId, steps, visible: next, preview: nextPreview };
      });
    };

    const tick = () => {
      if (!alive) return;
      if (cursor.current >= steps.length) {
        const reset = openingVisible(steps);
        cursor.current = 1;
        idRef.current = 1;
        setReplyRun(null);
        publish(reset, previewOf(reset, ""));
        wait(dwell(steps[0]!), tick);
        return;
      }
      const step = steps[cursor.current]!;
      cursor.current += 1;
      reveal(step);
      if (step.kind === "ai") setReplyRun(runId);
      wait(dwell(step), tick);
    };

    const shown = steps[Math.max(0, Math.min(cursor.current, steps.length) - 1)] ?? steps[0]!;
    wait(dwell(shown), tick);

    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [active, reduced, steps, runId, userPaused]);

  return {
    visible,
    preview,
    userPaused,
    replyOn: replyRun === runId,
    toggle() {
      setUserPaused((paused) => !paused);
    },
    replay() {
      setUserPaused(false);
      setReplyRun(null);
      setRunId((value) => value + 1);
    },
    clearReply() {
      setReplyRun(null);
    },
  };
}

type InboxSectionProps = {
  namespace: InboxNamespace;
  /** Hide the live chat frame (e.g. when the hero already embeds it). */
  showDemo?: boolean;
};

type InboxDemoProps = {
  namespace: InboxNamespace;
  className?: string;
};

export function InboxDemo({ namespace, className }: InboxDemoProps) {
  return (
    <InboxSectionBody
      namespace={namespace}
      mode="demo"
      className={className}
    />
  );
}

export function InboxSection({ namespace, showDemo = true }: InboxSectionProps) {
  return (
    <InboxSectionBody
      namespace={namespace}
      mode="section"
      showDemo={showDemo}
    />
  );
}

function InboxSectionBody({
  namespace,
  mode,
  showDemo = true,
  className,
}: {
  namespace: InboxNamespace;
  mode: "section" | "demo";
  showDemo?: boolean;
  className?: string;
}) {
  const config = CONFIG[namespace];
  const tInbox = useTranslations(`${namespace}.inbox`);
  const tChat = useTranslations(
    config.chatFromHero ? `${namespace}.hero.chat` : `${namespace}.inbox.chat`,
  );
  const tDemo = useTranslations("PlatformInbox");
  const nav = useTranslations("Nav");
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [entered, setEntered] = useState(false);
  const [armed, setArmed] = useState(false);
  const [onScreen, setOnScreen] = useState(mode === "demo");
  const [tabOn, setTabOn] = useState(true);

  const transferLabel = config.chatFromHero ? tChat("transfer") : tChat("transferLabel");
  const typingLabel = config.chatFromHero ? tChat("typing") : tChat("typingLabel");
  const fallbackCustomer = tDemo("fallbackCustomer");
  const fallbackAi = tDemo("fallbackAi");
  const fallbackAgent = tDemo("fallbackAgent");

  const rawSteps = tChat.raw("steps") as RawStep[];
  const rawSidebar = tChat.raw("sidebar") as Array<{
    name: string;
    preview: string;
    platform?: string;
    channel?: string;
  }>;
  const stepsKey = JSON.stringify(rawSteps);
  const sidebarKey = JSON.stringify(rawSidebar);

  const steps = useMemo(
    () =>
      toInboxSteps(rawSteps, transferLabel, {
        customer: fallbackCustomer,
        ai: fallbackAi,
        agent: fallbackAgent,
      }),
    // rawSteps is read through stepsKey so a new array identity does not restart the demo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [stepsKey, transferLabel, fallbackCustomer, fallbackAi, fallbackAgent],
  );

  const sidebar = useMemo<SidebarItem[]>(
    () =>
      rawSidebar.map((row) => ({
        name: row.name,
        preview: row.preview,
        platform: row.platform ?? config.platform,
        channel: row.channel ?? config.channel,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sidebarKey, config.platform, config.channel],
  );

  const playback = useInboxPlayback(steps, !reduced && onScreen && tabOn, reduced);
  const frameDelay = "310ms";

  useLayoutEffect(() => {
    const node = sectionRef.current;
    if (!node || reduced) return;
    const rect = node.getBoundingClientRect();
    const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
    const seen = rect.height > 0 && visibleHeight / rect.height >= 0.12;
    setArmed(true);
    if (seen) {
      setEntered(true);
      setOnScreen(true);
    }
  }, [reduced]);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) setEntered(true);
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabOn(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const customerName = tChat("customerName");
  const deptName = config.chatFromHero ? config.channel : tChat("deptName");
  const rows = withActive(
    sidebar,
    customerName,
    playback.preview,
    config.platform,
    config.channel,
  );
  const active = rows[0] ?? {
    name: customerName,
    preview: playback.preview,
    platform: config.platform,
    channel: config.channel,
  };

  const frame = (
    <div
      className={cn(
        "inbox-section__shell",
        mode === "section" && "inbox-enter",
      )}
      style={mode === "section" ? enterStyle(frameDelay, "12px", "440ms") : undefined}
    >
      <InboxFrame
        browserUrl={tChat("browserUrl")}
        inboxTitle={tChat("inboxTitle")}
        aiLabel={tChat("aiLabel")}
        agentLabel={tChat("agentLabel")}
        typingLabel={typingLabel}
        composerHint={tDemo("composerHint")}
        deptName={deptName}
        active={active}
        rows={rows}
        visible={playback.visible}
        replyOn={playback.replyOn}
        reduced={reduced}
        onGlowEnd={playback.clearReply}
        controls={
          reduced ? null : (
            <div className="inbox-transport" role="group" aria-label={tDemo("controls")}>
              <button
                type="button"
                className="inbox-transport__btn"
                aria-pressed={playback.userPaused}
                aria-label={playback.userPaused ? tDemo("resume") : tDemo("pause")}
                onClick={playback.toggle}
              >
                {playback.userPaused ? (
                  <Play className="size-3" aria-hidden />
                ) : (
                  <Pause className="size-3" aria-hidden />
                )}
              </button>
              <button
                type="button"
                className="inbox-transport__btn"
                aria-label={tDemo("replay")}
                onClick={playback.replay}
              >
                <RotateCcw className="size-3" aria-hidden />
              </button>
            </div>
          )
        }
      />
    </div>
  );

  if (mode === "demo") {
    return (
      <div
        ref={sectionRef as RefObject<HTMLDivElement | null>}
        className={cn(
          "inbox-demo inbox-section",
          config.legacyClass,
          className,
        )}
      >
        {frame}
        <p className="sr-only">{tDemo("summary", { script: scriptOf(steps) })}</p>
      </div>
    );
  }

  return (
    <section
      ref={sectionRef}
      id={config.sectionId}
      className={cn(
        "inbox-section",
        config.legacyClass,
        !showDemo && "inbox-section--copy",
        !reduced && armed && "is-armed",
        (reduced || entered) && "is-in",
      )}
      aria-labelledby={config.titleId}
    >
      <div className="inbox-section__inner">
        <div className="section-intro inbox-section__intro">
          <h2 id={config.titleId} className="inbox-section__title">
            <span
              className="inbox-section__title-line inbox-enter"
              style={enterStyle("0ms", "12px", "420ms")}
            >
              {tInbox("titleLine1")}
            </span>
            <span
              className="inbox-section__title-line inbox-enter"
              style={enterStyle("75ms", "10px", "400ms")}
            >
              {tInbox("titleLine2")}
            </span>
          </h2>
          <p className="inbox-section__desc inbox-enter" style={enterStyle("155ms", "8px", "380ms")}>
            {tInbox("description")}
          </p>
          <div className="inbox-section__actions inbox-enter" style={enterStyle("230ms", "8px", "360ms")}>
            <DemoRequestButton
              placement={`inbox-${config.platform}`}
              source={config.ctaSource ?? `${config.platform}-inbox`}
              className="btn-primary"
            >
              {tInbox("cta")}
              <ArrowUpRight className="size-4" aria-hidden />
            </DemoRequestButton>
            <RegisterCtaLink
              placement={`inbox-${config.platform}`}
              className="btn-secondary"
            >
              {nav("startFree")}
            </RegisterCtaLink>
          </div>
          <p className="sr-only">{tDemo("summary", { script: scriptOf(steps) })}</p>
        </div>

        {showDemo ? frame : null}
      </div>
    </section>
  );
}

function InboxFrame({
  browserUrl,
  inboxTitle,
  aiLabel,
  agentLabel,
  typingLabel,
  composerHint,
  deptName,
  active,
  rows,
  visible,
  replyOn,
  reduced,
  onGlowEnd,
  controls,
}: {
  browserUrl: string;
  inboxTitle: string;
  aiLabel: string;
  agentLabel: string;
  typingLabel: string;
  composerHint: string;
  deptName: string;
  active: SidebarItem;
  rows: SidebarItem[];
  visible: Visible[];
  replyOn: boolean;
  reduced: boolean;
  onGlowEnd: () => void;
  controls: ReactNode;
}) {
  const threadRef = useRef<HTMLDivElement>(null);
  const speaker = speakerOf(visible);
  const chosen = chosenReply(visible);
  const meta = deptName && deptName !== active.channel ? `${active.channel} · ${deptName}` : active.channel;

  useLayoutEffect(() => {
    const node = threadRef.current;
    if (!node) return;
    const pageX = window.scrollX;
    const pageY = window.scrollY;
    node.scrollTop = reduced ? 0 : node.scrollHeight;
    if (window.scrollX !== pageX || window.scrollY !== pageY) {
      window.scrollTo(pageX, pageY);
    }
  }, [visible, reduced]);

  return (
    <div
      className={cn("inbox-stage", replyOn && "is-reply")}
      onAnimationEnd={(event) => {
        if (event.animationName === "inbox-glow") onGlowEnd();
      }}
    >
      <div className="inbox-frame inbox-chat__browser" aria-hidden="true" inert>
        <div className="inbox-chat__chrome">
          <span className="inbox-chat__dot inbox-chat__dot--r" />
          <span className="inbox-chat__dot inbox-chat__dot--y" />
          <span className="inbox-chat__dot inbox-chat__dot--g" />
          <div className="inbox-chat__url">{browserUrl}</div>
        </div>
        <div className="inbox-chat__desk">
          <aside className="inbox-chat__sidebar">
            <p className="inbox-chat__sidebar-title">{inboxTitle}</p>
            <ul className="inbox-chat__list">
              {rows.map((row, index) => (
                <li
                  key={`${row.platform}-${row.name}`}
                  className={cn("inbox-chat__list-item", index === 0 && "is-active")}
                >
                  <PlatformIcon name={row.platform} size={14} frameClassName="h-6 w-6" />
                  <span className="min-w-0 flex-1">
                    <span className="inbox-chat__list-name">{row.name}</span>
                    <span className="inbox-chat__list-preview">{row.preview}</span>
                  </span>
                </li>
              ))}
            </ul>
          </aside>
          <div className="inbox-chat__main">
            <div className="inbox-chat__main-bar">
              <div className="flex min-w-0 items-center gap-2.5">
                <PlatformIcon name={active.platform} size={18} frameClassName="h-8 w-8" />
                <div className="min-w-0 text-left">
                  <p className="inbox-chat__who-name">{active.name}</p>
                  <p className="inbox-chat__who-meta">{meta}</p>
                </div>
              </div>
              <span className={cn("inbox-chat__live", speaker === "agent" && "is-agent")}>
                {speaker === "agent" ? (
                  <UserRound className="size-3.5" aria-hidden />
                ) : (
                  <Sparkles className="size-3.5" aria-hidden />
                )}
                {speaker === "agent" ? agentLabel : aiLabel}
              </span>
            </div>
            <div ref={threadRef} className="inbox-chat__thread">
              {visible.map((item) => (
                <ThreadItem
                  key={item.id}
                  item={item}
                  aiLabel={aiLabel}
                  agentLabel={agentLabel}
                  typingLabel={typingLabel}
                  chosen={chosen}
                />
              ))}
            </div>
            <div className="inbox-chat__composer">
              <span className="inbox-chat__composer-fake">{composerHint}</span>
            </div>
          </div>
        </div>
      </div>
      {controls}
    </div>
  );
}

function ThreadItem({
  item,
  aiLabel,
  agentLabel,
  typingLabel,
  chosen,
}: {
  item: Visible;
  aiLabel: string;
  agentLabel: string;
  typingLabel: string;
  chosen: string | null;
}) {
  const arrive = item.id !== 1;

  if (item.type === "typing") {
    return (
      <div className={cn("inbox-chat__row inbox-chat__row--out", arrive && "is-arrive")}>
        <div className="inbox-chat__bubble inbox-chat__bubble--ai inbox-chat__typing">
          <span className="inbox-chat__typing-dot" />
          <span className="inbox-chat__typing-dot" />
          <span className="inbox-chat__typing-dot" />
          <span className="sr-only">{typingLabel}</span>
        </div>
        <span className="inbox-chat__avatar inbox-chat__avatar--ai">
          <Bot className="size-3.5" aria-hidden />
        </span>
      </div>
    );
  }

  if (item.type === "transfer") {
    return (
      <div className={cn("inbox-chat__transfer", arrive && "is-arrive")}>
        <span>{item.text}</span>
      </div>
    );
  }

  if (item.type === "buttons") {
    return (
      <div className={cn("inbox-chat__row inbox-chat__row--out inbox-chat__row--rich", arrive && "is-arrive")}>
        <div className="inbox-chat__bubble inbox-chat__bubble--ai inbox-chat__bubble--rich">
          <span className="inbox-chat__who">{aiLabel}</span>
          {item.text ? <p>{item.text}</p> : null}
          <div className="inbox-chat__actions">
            {item.buttons.map((label) => (
              <span key={label} className={cn("inbox-chat__action", label === chosen && "is-chosen")}>
                {label}
              </span>
            ))}
          </div>
        </div>
        <span className="inbox-chat__avatar inbox-chat__avatar--ai">
          <Bot className="size-3.5" aria-hidden />
        </span>
      </div>
    );
  }

  const outgoing = item.kind === "ai" || item.kind === "agent";
  if (!outgoing) {
    return (
      <div className={cn("inbox-chat__row inbox-chat__row--in", arrive && "is-arrive")}>
        <div className="inbox-chat__bubble inbox-chat__bubble--customer">
          <p>{item.text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("inbox-chat__row inbox-chat__row--out", arrive && "is-arrive")}>
      <div
        className={cn(
          "inbox-chat__bubble",
          item.kind === "ai" && "inbox-chat__bubble--ai",
          item.kind === "agent" && "inbox-chat__bubble--agent",
        )}
      >
        <span className="inbox-chat__who">{item.kind === "ai" ? aiLabel : agentLabel}</span>
        <p>{item.text}</p>
      </div>
      <span
        className={cn(
          "inbox-chat__avatar",
          item.kind === "ai" ? "inbox-chat__avatar--ai" : "inbox-chat__avatar--agent",
        )}
      >
        {item.kind === "ai" ? (
          <Bot className="size-3.5" aria-hidden />
        ) : (
          <UserRound className="size-3.5" aria-hidden />
        )}
      </span>
    </div>
  );
}
