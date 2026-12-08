"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  BoldIcon,
  FileTextIcon,
  ForwardIcon,
  GlobeIcon,
  ItalicIcon,
  ListIcon,
  PaperclipIcon,
  PenLineIcon,
  ReplyIcon,
  SendIcon,
  SparklesIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { IconTile } from "@/components/reui/icon-tile";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import "./email-composer.css";

type SourceId = "gmail" | "outlook" | "domain";
type TemplateId = "plain" | "quote";
type ThreadId = "inbound" | "reply" | "forward";

const SOURCES = ["gmail", "outlook", "domain"] as const satisfies ReadonlyArray<SourceId>;

const THREAD = [
  { id: "inbound", Icon: PenLineIcon, badge: "info-light" as const },
  { id: "reply", Icon: ReplyIcon, badge: "success-light" as const },
  { id: "forward", Icon: ForwardIcon, badge: "warning-light" as const },
] as const satisfies ReadonlyArray<{
  id: ThreadId;
  Icon: typeof PenLineIcon;
  badge: "info-light" | "success-light" | "warning-light";
}>;

const POINTS = [
  { id: "templates", Icon: FileTextIcon, badge: "primary-light" as const },
  { id: "mime", Icon: PaperclipIcon, badge: "info-light" as const },
  { id: "thread", Icon: ReplyIcon, badge: "success-light" as const },
] as const;

const ATTACHMENTS = [
  { id: "invoice", sizeKey: "invoiceSize" },
  { id: "brief", sizeKey: "briefSize" },
] as const;

const SOURCE_ICONS = {
  gmail: "/icons/platforms/gmail.png",
  outlook: "/icons/platforms/outlook.png",
} as const;

function SourceMark({ id }: { id: SourceId }) {
  if (id === "domain") {
    return <GlobeIcon className="size-3.5" aria-hidden="true" />;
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

export function EmailComposerSection() {
  const t = useTranslations("EmailProductPage.composer");
  const reduced = usePrefersReducedMotion();
  const [source, setSource] = useState<SourceId>("domain");
  const [template, setTemplate] = useState<TemplateId>("plain");
  const [threadIndex, setThreadIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setThreadIndex((current) => (current + 1) % THREAD.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [reduced, paused]);

  const activeThread = reduced ? 2 : threadIndex;

  return (
    <section
      id="email-composer"
      className="ep-compose border-t border-line"
      aria-labelledby="email-composer-title"
    >
      <Container className="section">
        <header className="section-intro ep-compose__header">
          <p className="wa-section-label">
            <PenLineIcon aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h2
            id="email-composer-title"
            className="heading-section mt-3 text-balance"
          >
            {t("title")}
          </h2>
          <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>
        </header>

        <div
          className="ep-compose__board motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <article className="ep-compose__sheet" aria-label={t("sheetLabel")}>
            <div className="ep-compose__sheet-bar">
              <div className="ep-compose__sheet-title">
                <IconTile
                  variant="soft"
                  size="sm"
                  aria-hidden="true"
                  className="ep-compose__sheet-tile"
                >
                  <SparklesIcon />
                </IconTile>
                <div className="min-w-0">
                  <p className="ep-compose__sheet-kicker">{t("sheetLabel")}</p>
                  <p className="ep-compose__sheet-subject">{t("subject")}</p>
                </div>
              </div>
              <Badge variant="success-light" radius="full">
                {t("readyBadge")}
              </Badge>
            </div>

            <div className="ep-compose__field">
              <p className="ep-compose__label">{t("fields.from")}</p>
              <div
                className="ep-compose__sources"
                role="radiogroup"
                aria-label={t("fields.from")}
              >
                {SOURCES.map((id) => {
                  const selected = id === source;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={cn(
                        "ep-compose__source",
                        selected && "is-on",
                        `is-${id}`,
                      )}
                      onClick={() => setSource(id)}
                    >
                      <SourceMark id={id} />
                      <span>{t(`sources.${id}`)}</span>
                    </button>
                  );
                })}
              </div>
              <p className="ep-compose__from-value">{t(`from.${source}`)}</p>
            </div>

            <div className="ep-compose__recipients">
              <div className="ep-compose__recipient-row">
                <span className="ep-compose__label">{t("fields.to")}</span>
                <span className="ep-compose__chip">{t("to")}</span>
              </div>
              <div className="ep-compose__recipient-row">
                <span className="ep-compose__label">{t("fields.cc")}</span>
                <span className="ep-compose__chip ep-compose__chip--muted">
                  {t("cc")}
                </span>
              </div>
              <div className="ep-compose__recipient-row">
                <span className="ep-compose__label">{t("fields.subject")}</span>
                <span className="ep-compose__subject-line">{t("subject")}</span>
              </div>
            </div>

            <div className="ep-compose__editor">
              <div className="ep-compose__toolbar">
                <div className="ep-compose__marks" aria-hidden="true">
                  <span>
                    <BoldIcon className="size-3.5" />
                  </span>
                  <span>
                    <ItalicIcon className="size-3.5" />
                  </span>
                  <span>
                    <ListIcon className="size-3.5" />
                  </span>
                </div>
                <div
                  className="ep-compose__templates"
                  role="tablist"
                  aria-label={t("template")}
                >
                  {(["plain", "quote"] as const).map((id) => {
                    const selected = template === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        className={cn(
                          "ep-compose__template",
                          selected && "is-on",
                        )}
                        onClick={() => setTemplate(id)}
                      >
                        <FileTextIcon className="size-3.5" aria-hidden="true" />
                        {t(`templates.${id}`)}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p
                key={template}
                className="ep-compose__body motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none"
              >
                {t(`bodies.${template}`)}
              </p>
            </div>

            <ul className="ep-compose__files" aria-label={t("attachmentsLabel")}>
              {ATTACHMENTS.map(({ id, sizeKey }) => (
                <li key={id}>
                  <span className="ep-compose__file-icon" aria-hidden="true">
                    <PaperclipIcon className="size-3.5" />
                  </span>
                  <span className="ep-compose__file-meta">
                    <span className="ep-compose__file-name">
                      {t(`attachments.${id}`)}
                    </span>
                    <span className="ep-compose__file-size">
                      {t(`attachments.${sizeKey}`)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="ep-compose__sheet-foot">
              <p className="ep-compose__hint">{t("shortcut")}</p>
              <Button type="button" size="sm" className="ep-compose__send" tabIndex={-1}>
                <SendIcon data-icon="inline-start" aria-hidden="true" />
                {t("sendLabel")}
              </Button>
            </div>
          </article>

          <aside className="ep-compose__thread" aria-label={t("threadLabel")}>
            <div className="ep-compose__thread-bar">
              <p className="ep-compose__thread-title">{t("threadLabel")}</p>
              <Badge variant="info-light" radius="full">
                {t("liveLabel")}
              </Badge>
            </div>

            <ol className="ep-compose__timeline">
              {THREAD.map(({ id, Icon, badge }, index) => {
                const state =
                  index < activeThread
                    ? "done"
                    : index === activeThread
                      ? "active"
                      : "waiting";
                return (
                  <li
                    key={id}
                    className={cn(
                      "ep-compose__step",
                      `is-${state}`,
                    )}
                  >
                    <div className="ep-compose__step-rail" aria-hidden="true">
                      <span className="ep-compose__step-dot">
                        <Icon className="size-3.5" />
                      </span>
                      {index < THREAD.length - 1 ? (
                        <span className="ep-compose__step-line" />
                      ) : null}
                    </div>
                    <div className="ep-compose__step-body">
                      <div className="ep-compose__step-top">
                        <Badge variant={badge} radius="full">
                          {t(`thread.${id}.kind`)}
                        </Badge>
                        <time className="ep-compose__step-time">
                          {t(`thread.${id}.time`)}
                        </time>
                      </div>
                      <p className="ep-compose__step-text">
                        {t(`thread.${id}.text`)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>

        <ul className="ep-compose__points">
          {POINTS.map(({ id, Icon, badge }) => (
            <li key={id}>
              <Card className="ep-compose__point overflow-visible">
                <CardHeader className="ep-compose__point-head">
                  <IconTile
                    variant="soft"
                    size="lg"
                    aria-hidden="true"
                    className="ep-compose__point-tile"
                  >
                    <Icon />
                  </IconTile>
                  <Badge variant={badge} radius="full">
                    {t(`points.${id}.badge`)}
                  </Badge>
                </CardHeader>
                <CardContent className="ep-compose__point-body">
                  <CardTitle className="ep-compose__point-title tracking-tight">
                    {t(`points.${id}.title`)}
                  </CardTitle>
                  <CardDescription className="ep-compose__point-copy">
                    {t(`points.${id}.body`)}
                  </CardDescription>
                </CardContent>
                <CardFooter className="ep-compose__point-foot">
                  <span>{t(`points.${id}.footer`)}</span>
                </CardFooter>
              </Card>
            </li>
          ))}
        </ul>

        <p className="sr-only" aria-live="polite">
          {t(`status.${THREAD[activeThread]?.id ?? "inbound"}`)}
        </p>
      </Container>
    </section>
  );
}
