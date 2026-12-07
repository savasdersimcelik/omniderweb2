"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeftIcon,
  BotIcon,
  SearchIcon,
  SparklesIcon,
  UserRoundIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";
import "./email-inbox-theme.css";

export type EmailInboxNamespace =
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook";

type EmailInboxConfig = {
  titleId: string;
  legacyClass: string;
  platform: "email" | "gmail" | "outlook";
  mailbox: string;
};

const CONFIG: Record<EmailInboxNamespace, EmailInboxConfig> = {
  PlatformEmail: {
    titleId: "em-inbox-title",
    legacyClass: "em-inbox",
    platform: "email",
    mailbox: "support@brand.com",
  },
  PlatformGmail: {
    titleId: "gm-inbox-title",
    legacyClass: "gm-inbox",
    platform: "gmail",
    mailbox: "support@brand.com",
  },
  PlatformOutlook: {
    titleId: "ol-inbox-title",
    legacyClass: "ol-inbox",
    platform: "outlook",
    mailbox: "support@brand.com",
  },
};

type EmailMessage = {
  id: string;
  from: string;
  email: string;
  subject: string;
  preview: string;
  time: string;
  unread?: boolean;
  body: string[];
  aiDraft: string;
};

type EmailInboxSectionProps = {
  namespace: EmailInboxNamespace;
};

type EmailInboxDemoEmbedProps = {
  namespace: EmailInboxNamespace;
  className?: string;
};

export function EmailInboxDemo({
  namespace,
  className,
}: EmailInboxDemoEmbedProps) {
  const config = CONFIG[namespace];
  const t = useTranslations(`${namespace}.inbox`);
  const messages = t.raw("demo.messages") as EmailMessage[];

  return (
    <div
      className={cn(
        "email-inbox-demo-embed email-inbox-section",
        config.legacyClass,
        className,
      )}
    >
      <div className="email-inbox-section__shell">
        <EmailInboxDemoFrame
          platform={config.platform}
          mailbox={config.mailbox}
          browserUrl={t("demo.browserUrl")}
          inboxTitle={t("demo.inboxTitle")}
          searchPlaceholder={t("demo.searchPlaceholder")}
          backLabel={t("demo.backLabel")}
          aiLabel={t("demo.aiLabel")}
          agentLabel={t("demo.agentLabel")}
          toLabel={t("demo.toLabel")}
          draftLabel={t("demo.draftLabel")}
          replyCta={t("demo.replyCta")}
          assignCta={t("demo.assignCta")}
          messages={messages}
        />
      </div>
    </div>
  );
}

export function EmailInboxSection({ namespace }: EmailInboxSectionProps) {
  const config = CONFIG[namespace];
  const t = useTranslations(`${namespace}.inbox`);
  const messages = t.raw("demo.messages") as EmailMessage[];

  return (
    <section
      id="inbox"
      className={cn(
        "email-inbox-section",
        config.legacyClass,
        "border-t border-line",
      )}
      aria-labelledby={config.titleId}
    >
      <div className="email-inbox-section__inner">
        <div className="section-intro email-inbox-section__intro">
          <h2 id={config.titleId} className="email-inbox-section__title">
            <span className="email-inbox-section__title-line">
              {t("titleLine1")}
            </span>
            <span className="email-inbox-section__title-line">
              {t("titleLine2")}
            </span>
          </h2>
          <p className="email-inbox-section__desc">{t("description")}</p>
        </div>

        <div className="email-inbox-section__shell">
          <EmailInboxDemoFrame
            platform={config.platform}
            mailbox={config.mailbox}
            browserUrl={t("demo.browserUrl")}
            inboxTitle={t("demo.inboxTitle")}
            searchPlaceholder={t("demo.searchPlaceholder")}
            backLabel={t("demo.backLabel")}
            aiLabel={t("demo.aiLabel")}
            agentLabel={t("demo.agentLabel")}
            toLabel={t("demo.toLabel")}
            draftLabel={t("demo.draftLabel")}
            replyCta={t("demo.replyCta")}
            assignCta={t("demo.assignCta")}
            messages={messages}
          />
        </div>
      </div>
    </section>
  );
}

function EmailInboxDemoFrame({
  platform,
  mailbox,
  browserUrl,
  inboxTitle,
  searchPlaceholder,
  backLabel,
  aiLabel,
  agentLabel,
  toLabel,
  draftLabel,
  replyCta,
  assignCta,
  messages,
}: {
  platform: EmailInboxConfig["platform"];
  mailbox: string;
  browserUrl: string;
  inboxTitle: string;
  searchPlaceholder: string;
  backLabel: string;
  aiLabel: string;
  agentLabel: string;
  toLabel: string;
  draftLabel: string;
  replyCta: string;
  assignCta: string;
  messages: EmailMessage[];
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = useMemo(
    () =>
      selectedId
        ? (messages.find((m) => m.id === selectedId) ?? null)
        : null,
    [messages, selectedId],
  );

  return (
    <div className="email-inbox-demo" aria-label={inboxTitle}>
      <div className="email-inbox-demo__chrome">
        <span className="email-inbox-demo__dot email-inbox-demo__dot--r" />
        <span className="email-inbox-demo__dot email-inbox-demo__dot--y" />
        <span className="email-inbox-demo__dot email-inbox-demo__dot--g" />
        <div className="email-inbox-demo__url">{browserUrl}</div>
      </div>

      <div className="email-inbox-demo__toolbar">
        {selected ? (
          <button
            type="button"
            className="email-inbox-demo__back"
            onClick={() => setSelectedId(null)}
          >
            <ArrowLeftIcon className="size-4" aria-hidden />
            {backLabel}
          </button>
        ) : (
          <div className="email-inbox-demo__brand">
            <PlatformIcon name={platform} size={18} frameClassName="h-8 w-8" />
            <div className="min-w-0">
              <p className="email-inbox-demo__brand-title">{inboxTitle}</p>
              <p className="email-inbox-demo__brand-sub">{mailbox}</p>
            </div>
          </div>
        )}

        {selected ? (
          <span className="email-inbox-demo__live">
            <SparklesIcon className="size-3.5" aria-hidden />
            {aiLabel}
          </span>
        ) : (
          <div className="email-inbox-demo__search">
            <SearchIcon className="size-3.5" aria-hidden />
            <span>{searchPlaceholder}</span>
          </div>
        )}
      </div>

      {!selected ? (
        <ul className="email-inbox-demo__list" aria-label={inboxTitle}>
          {messages.map((msg) => (
            <li key={msg.id}>
              <button
                type="button"
                className={cn(
                  "email-inbox-demo__row",
                  msg.unread && "is-unread",
                )}
                onClick={() => setSelectedId(msg.id)}
              >
                <span className="email-inbox-demo__avatar" aria-hidden>
                  {msg.from.slice(0, 1)}
                </span>
                <span className="email-inbox-demo__from">{msg.from}</span>
                <span className="email-inbox-demo__main">
                  <span className="email-inbox-demo__subject">
                    {msg.subject}
                  </span>
                  <span className="email-inbox-demo__preview">
                    — {msg.preview}
                  </span>
                </span>
                <span className="email-inbox-demo__time">{msg.time}</span>
                {msg.unread ? (
                  <span className="email-inbox-demo__unread" aria-hidden />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <section className="email-inbox-demo__detail" aria-live="polite">
          <div className="email-inbox-demo__detail-scroll">
            <h3 className="email-inbox-demo__detail-subject">
              {selected.subject}
            </h3>

            <div className="email-inbox-demo__meta">
              <span
                className="email-inbox-demo__avatar email-inbox-demo__avatar--lg"
                aria-hidden
              >
                {selected.from.slice(0, 1)}
              </span>
              <div className="min-w-0">
                <p className="email-inbox-demo__meta-from">
                  {selected.from}
                  <span>{selected.email}</span>
                </p>
                <p className="email-inbox-demo__meta-to">
                  {toLabel} {mailbox}
                </p>
              </div>
              <time className="email-inbox-demo__meta-time">
                {selected.time}
              </time>
            </div>

            <div className="email-inbox-demo__body">
              {selected.body.map((paragraph, index) => (
                <p key={`${selected.id}-${index}`}>{paragraph}</p>
              ))}
            </div>

            <div className="email-inbox-demo__draft">
              <div className="email-inbox-demo__draft-head">
                <span className="email-inbox-demo__draft-who">
                  <BotIcon className="size-3.5" aria-hidden />
                  {draftLabel}
                </span>
                <span className="email-inbox-demo__draft-agent">
                  <UserRoundIcon className="size-3.5" aria-hidden />
                  {agentLabel}
                </span>
              </div>
              <p>{selected.aiDraft}</p>
              <div className="email-inbox-demo__draft-actions">
                <span className="email-inbox-demo__btn email-inbox-demo__btn--primary">
                  {replyCta}
                </span>
                <span className="email-inbox-demo__btn">{assignCta}</span>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
