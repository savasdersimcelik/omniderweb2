"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ArrowUpRight, Bot, Sparkles, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { DemoRequestButton } from "@/components/demo";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { Link } from "@/i18n/navigation";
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

const STEP_MS = 1700;
const LOOP_PAUSE_MS = 3000;
const SIDEBAR_TICK_MS = 2400;

/** Collapse product / mixed scripts into one button-forward demo. */
function toInboxSteps(raw: RawStep[], transferLabel: string): Step[] {
  const customers = raw.filter((s) => s.kind === "customer");
  const buttonsStep = raw.find((s) => s.kind === "buttons");
  const ai =
    raw.find((s) => s.kind === "ai") ??
    raw.find((s) => s.kind === "product_list") ??
    raw.find((s) => s.kind === "product_detail");
  const agent = raw.find((s) => s.kind === "agent");
  const transfer = raw.find((s) => s.kind === "transfer");

  const buttons = buttonsStep?.buttons?.filter(Boolean) ?? [];

  const steps: Step[] = [
    {
      kind: "customer",
      text: customers[0]?.text ?? "Hi!",
    },
    { kind: "typing" },
    {
      kind: "ai",
      text:
        ai?.text ||
        buttonsStep?.text ||
        "Sure — how would you like to continue?",
    },
  ];

  if (buttons.length) {
    steps.push({
      kind: "buttons",
      text: buttonsStep?.text,
      buttons,
    });
    steps.push({ kind: "customer", text: buttons[0]! });
  } else if (customers[1]?.text) {
    steps.push({ kind: "customer", text: customers[1].text });
  }

  steps.push({
    kind: "transfer",
    text: transfer?.text || transferLabel,
  });
  steps.push({
    kind: "agent",
    text: agent?.text || "Happy to help — what do you need?",
  });

  return steps;
}

type InboxSectionProps = {
  namespace: InboxNamespace;
};

export function InboxSection({ namespace }: InboxSectionProps) {
  const config = CONFIG[namespace];
  const tInbox = useTranslations(`${namespace}.inbox`);
  const tChat = useTranslations(
    config.chatFromHero ? `${namespace}.hero.chat` : `${namespace}.inbox.chat`,
  );
  const nav = useTranslations("Nav");

  const transferLabel = config.chatFromHero
    ? tChat("transfer")
    : tChat("transferLabel");
  const typingLabel = config.chatFromHero
    ? tChat("typing")
    : tChat("typingLabel");

  const rawSteps = tChat.raw("steps") as RawStep[];
  const rawSidebar = tChat.raw("sidebar") as Array<{
    name: string;
    preview: string;
    platform?: string;
    channel?: string;
    time?: string;
    unread?: number;
  }>;

  const steps = useMemo(
    () => toInboxSteps(rawSteps, transferLabel),
    [rawSteps, transferLabel],
  );

  const sidebar = useMemo<SidebarItem[]>(
    () =>
      rawSidebar.map((row) => ({
        name: row.name,
        preview: row.preview,
        platform: row.platform ?? config.platform,
        channel: row.channel ?? config.channel,
      })),
    [rawSidebar, config.platform, config.channel],
  );

  const copy = {
    browserUrl: tChat("browserUrl"),
    inboxTitle: tChat("inboxTitle"),
    aiLabel: tChat("aiLabel"),
    agentLabel: tChat("agentLabel"),
    customerName: tChat("customerName"),
    deptName: config.chatFromHero ? config.channel : tChat("deptName"),
    transferLabel,
    typingLabel,
    sidebar,
    steps,
  };

  const cta = config.showCta ? (
    <div className="inbox-section__actions">
      <DemoRequestButton source={config.ctaSource!} className="btn-primary">
        {tInbox("cta")}
        <ArrowUpRight className="size-4" aria-hidden />
      </DemoRequestButton>
      <Link href="/register" className="btn-secondary">
        {nav("startFree")}
      </Link>
    </div>
  ) : null;

  return (
    <section
      id={config.sectionId}
      className={cn("inbox-section", config.legacyClass)}
      aria-labelledby={config.titleId}
    >
      <div className="inbox-section__inner">
        <div className="inbox-section__intro">
          <h2 id={config.titleId} className="inbox-section__title">
            <span className="inbox-section__title-line">
              {tInbox("titleLine1")}
            </span>
            <span className="inbox-section__title-line">
              {tInbox("titleLine2")}
            </span>
          </h2>
          <p className="inbox-section__desc">{tInbox("description")}</p>
          {cta}
        </div>

        <div className="inbox-section__shell">
          <InboxChat key={namespace} copy={copy} />
        </div>
      </div>
    </section>
  );
}

function InboxChat({
  copy,
}: {
  copy: {
    browserUrl: string;
    inboxTitle: string;
    aiLabel: string;
    agentLabel: string;
    customerName: string;
    deptName: string;
    typingLabel: string;
    sidebar: SidebarItem[];
    steps: Step[];
  };
}) {
  const [visible, setVisible] = useState<Visible[]>([]);
  const [step, setStep] = useState(0);
  const [order, setOrder] = useState(() => copy.sidebar.map((_, i) => i));
  const [freshIndex, setFreshIndex] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const bumpCursor = useRef(0);
  const msgId = useRef(0);
  const runGen = useRef(0);

  const active = copy.sidebar[0] ?? {
    name: copy.customerName,
    preview: "",
    platform: "whatsapp-business",
    channel: "WhatsApp",
  };

  useEffect(() => {
    if (freshIndex === null) return;
    const t = setTimeout(() => setFreshIndex(null), 1200);
    return () => clearTimeout(t);
  }, [freshIndex]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const pageX = window.scrollX;
    const pageY = window.scrollY;
    root.querySelectorAll<HTMLElement>(".inbox-chat__thread").forEach((el) => {
      if (el.offsetParent === null && getComputedStyle(el).display === "none") {
        return;
      }
      el.scrollTop = el.scrollHeight;
    });
    if (window.scrollX !== pageX || window.scrollY !== pageY) {
      window.scrollTo(pageX, pageY);
    }
  }, [visible]);

  useEffect(() => {
    if (copy.sidebar.length < 2) return;
    const tick = () => {
      const len = copy.sidebar.length;
      bumpCursor.current = (bumpCursor.current + 1) % len;
      const next =
        bumpCursor.current === 0
          ? (bumpCursor.current + 1) % len
          : bumpCursor.current;
      setOrder((prev) => [next, ...prev.filter((i) => i !== next)]);
      setFreshIndex(next);
    };
    const id = setInterval(tick, SIDEBAR_TICK_MS);
    return () => clearInterval(id);
  }, [copy.sidebar]);

  useEffect(() => {
    const gen = ++runGen.current;
    let timer: ReturnType<typeof setTimeout>;
    msgId.current = 0;

    const alive = () => gen === runGen.current;

    const run = (index: number) => {
      if (!alive()) return;
      if (index >= copy.steps.length) {
        timer = setTimeout(() => {
          if (!alive()) return;
          setVisible([]);
          setStep(0);
          run(0);
        }, LOOP_PAUSE_MS);
        return;
      }

      const item = copy.steps[index];
      setStep(index);

      if (item.kind === "buttons") {
        setVisible((prev) => [
          ...prev.filter((v) => v.type !== "typing"),
          {
            id: ++msgId.current,
            type: "buttons",
            text: item.text,
            buttons: item.buttons,
          },
        ]);
      } else if (item.kind === "transfer") {
        setVisible((prev) => [
          ...prev.filter((v) => v.type !== "typing"),
          {
            id: ++msgId.current,
            type: "transfer",
            text: item.text,
          },
        ]);
      } else if (item.kind === "typing") {
        setVisible((prev) => [
          ...prev,
          { id: ++msgId.current, type: "typing" },
        ]);
      } else {
        const kind = item.kind;
        setVisible((prev) => [
          ...prev.filter((v) => v.type !== "typing"),
          {
            id: ++msgId.current,
            type: "msg",
            kind,
            text: item.text,
          },
        ]);
      }

      timer = setTimeout(() => run(index + 1), STEP_MS);
    };

    timer = setTimeout(() => run(0), 0);
    return () => {
      clearTimeout(timer);
      runGen.current += 1;
    };
  }, [copy.steps]);
  function renderThread(keyPrefix: string) {
    return (
      <div className="inbox-chat__thread">
        {visible.map((item) => {
          if (item.type === "typing") {
            return (
              <div
                key={`${keyPrefix}-typing-${item.id}`}
                className="inbox-chat__row inbox-chat__row--out"
              >
                <div className="inbox-chat__bubble inbox-chat__bubble--ai inbox-chat__typing">
                  <span />
                  <span />
                  <span />
                  <span className="sr-only">{copy.typingLabel}</span>
                </div>
                <span className="inbox-chat__avatar inbox-chat__avatar--ai">
                  <Bot className="size-3.5" />
                </span>
              </div>
            );
          }

          if (item.type === "transfer") {
            return (
              <div
                key={`${keyPrefix}-xfer-${item.id}`}
                className="inbox-chat__transfer"
              >
                <span>{item.text}</span>
              </div>
            );
          }

          if (item.type === "buttons") {
            return (
              <div
                key={`${keyPrefix}-btns-${item.id}`}
                className="inbox-chat__row inbox-chat__row--out inbox-chat__row--rich"
              >
                <div className="inbox-chat__bubble inbox-chat__bubble--ai inbox-chat__bubble--rich">
                  <span className="inbox-chat__who">{copy.aiLabel}</span>
                  {item.text ? <p>{item.text}</p> : null}
                  <div className="inbox-chat__actions">
                    {item.buttons.map((label) => (
                      <span key={label} className="inbox-chat__action">
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="inbox-chat__avatar inbox-chat__avatar--ai">
                  <Bot className="size-3.5" />
                </span>
              </div>
            );
          }

          const isOut = item.kind === "ai" || item.kind === "agent";
          return (
            <div
              key={`${keyPrefix}-msg-${item.id}`}
              className={cn(
                "inbox-chat__row",
                isOut ? "inbox-chat__row--out" : "inbox-chat__row--in",
              )}
            >
              {isOut ? (
                <>
                  <div
                    className={cn(
                      "inbox-chat__bubble",
                      item.kind === "ai" && "inbox-chat__bubble--ai",
                      item.kind === "agent" && "inbox-chat__bubble--agent",
                    )}
                  >
                    <span className="inbox-chat__who">
                      {item.kind === "ai" ? copy.aiLabel : copy.agentLabel}
                    </span>
                    <p>{item.text}</p>
                  </div>
                  <span
                    className={cn(
                      "inbox-chat__avatar",
                      item.kind === "ai"
                        ? "inbox-chat__avatar--ai"
                        : "inbox-chat__avatar--agent",
                    )}
                  >
                    {item.kind === "ai" ? (
                      <Bot className="size-3.5" />
                    ) : (
                      <UserRound className="size-3.5" />
                    )}
                  </span>
                </>
              ) : (
                <div className="inbox-chat__bubble inbox-chat__bubble--customer">
                  <p>{item.text}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={rootRef} className="inbox-chat" aria-hidden="true" inert>
      <div className="inbox-chat__phone">
        <div className="inbox-chat__phone-notch" />
        <div className="inbox-chat__phone-bar">
          <PlatformIcon
            name={active.platform}
            size={16}
            frameClassName="h-5 w-5"
          />
          <div className="min-w-0 text-left">
            <p className="truncate text-[13px] font-semibold text-ink">
              {active.name}
            </p>
            <p className="truncate text-[11px] text-ink-subtle">
              {active.channel}
            </p>
          </div>
          <span className="inbox-chat__live">
            <Sparkles className="size-3" />
            AI
          </span>
        </div>
        {renderThread("phone")}
      </div>

      <div className="inbox-chat__browser">
        <div className="inbox-chat__chrome">
          <span className="inbox-chat__dot inbox-chat__dot--r" />
          <span className="inbox-chat__dot inbox-chat__dot--y" />
          <span className="inbox-chat__dot inbox-chat__dot--g" />
          <div className="inbox-chat__url">{copy.browserUrl}</div>
        </div>

        <div className="inbox-chat__desk">
          <aside className="inbox-chat__sidebar">
            <p className="inbox-chat__sidebar-title">{copy.inboxTitle}</p>
            <ul className="inbox-chat__list">
              {order.map((idx) => {
                const row = copy.sidebar[idx];
                if (!row) return null;
                return (
                  <li
                    key={`${row.platform}-${row.name}`}
                    className={cn(
                      "inbox-chat__list-item",
                      idx === 0 && "is-active",
                      idx === freshIndex && "is-fresh",
                    )}
                  >
                    <PlatformIcon
                      name={row.platform}
                      size={14}
                      frameClassName="h-6 w-6 rounded-full bg-white"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="inbox-chat__list-name">{row.name}</span>
                      <span className="inbox-chat__list-preview">
                        {row.preview}
                      </span>
                    </span>
                    {idx === freshIndex ? (
                      <span className="inbox-chat__unread" />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className="inbox-chat__main">
            <div className="inbox-chat__main-bar">
              <div className="flex min-w-0 items-center gap-2.5">
                <PlatformIcon
                  name={active.platform}
                  size={18}
                  frameClassName="h-8 w-8"
                />
                <div className="min-w-0 text-left">
                  <p className="truncate text-sm font-semibold text-ink">
                    {active.name}
                  </p>
                  <p className="truncate text-xs text-ink-subtle">
                    {active.channel} · {copy.deptName}
                  </p>
                </div>
              </div>
              <span className="inbox-chat__live">
                <Sparkles className="size-3.5" />
                {copy.aiLabel}
              </span>
            </div>
            {renderThread("desk")}
            <div className="inbox-chat__composer">
              <span className="inbox-chat__composer-fake">
                {copy.typingLabel}…
              </span>
            </div>
          </div>
        </div>
      </div>

      <span className="sr-only">
        Demo conversation step {step + 1} of {copy.steps.length}
      </span>
    </div>
  );
}
