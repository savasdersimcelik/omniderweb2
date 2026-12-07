"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  FolderKanbanIcon,
  FolderOpenIcon,
  GlobeIcon,
  InboxIcon,
  ReceiptTextIcon,
  ServerIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TagsIcon,
  UsersIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./email-folders.css";

type ThreadId = "orders" | "finance" | "people" | "inbox";
type SourceId = "gmail" | "outlook" | "domain" | "smtp";

const THREADS = [
  { id: "orders", source: "domain", FolderIcon: FolderOpenIcon },
  { id: "finance", source: "gmail", FolderIcon: ReceiptTextIcon },
  { id: "people", source: "outlook", FolderIcon: UsersIcon },
  { id: "inbox", source: "smtp", FolderIcon: InboxIcon },
] as const satisfies ReadonlyArray<{
  id: ThreadId;
  source: SourceId;
  FolderIcon: typeof InboxIcon;
}>;

const POINTS = [
  { id: "catalog", Icon: FolderKanbanIcon },
  { id: "arrival", Icon: SparklesIcon },
  { id: "custom", Icon: TagsIcon },
  { id: "hold", Icon: ShieldCheckIcon },
] as const;

const SOURCE_ICONS = {
  gmail: "/icons/platforms/gmail.png",
  outlook: "/icons/platforms/outlook.png",
} as const;

function SourceMark({ id }: { id: SourceId }) {
  if (id === "domain") {
    return <GlobeIcon className="h-4 w-4" aria-hidden="true" />;
  }

  if (id === "smtp") {
    return <ServerIcon className="h-4 w-4" aria-hidden="true" />;
  }

  return (
    <Image
      src={SOURCE_ICONS[id]}
      alt=""
      width={16}
      height={16}
      className="h-4 w-4 object-contain"
      unoptimized
    />
  );
}

const STEP_MS = 1800;

type Hold = {
  reduced: boolean;
  hover: boolean;
  hidden: boolean;
  visible: boolean;
};

export function EmailFoldersSection() {
  const t = useTranslations("EmailProductPage.folders");
  const boardRef = useRef<HTMLDivElement>(null);
  const hold = useRef<Hold>({
    reduced: false,
    hover: false,
    hidden: false,
    visible: true,
  });
  const [step, setStep] = useState(1);
  const index = Math.floor(step / 2) % THREADS.length;
  const phase = step % 2 === 0 ? "reading" : "filed";
  const active = THREADS[index] ?? THREADS[0];
  const FolderIcon = active.FolderIcon;
  const arrived = step > 1;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      hold.current.reduced = media.matches;
    };
    syncMotion();
    media.addEventListener("change", syncMotion);

    const node = boardRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        hold.current.visible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.25 },
    );
    if (node) observer.observe(node);

    const onVisibility = () => {
      hold.current.hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    const id = window.setInterval(() => {
      const gate = hold.current;
      if (gate.reduced || gate.hover || gate.hidden || !gate.visible) {
        return;
      }
      setStep((current) => current + 1);
    }, STEP_MS);

    return () => {
      window.clearInterval(id);
      media.removeEventListener("change", syncMotion);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <section
      id="email-folders"
      className={cn("ep-folders border-t border-line", `is-${active.source}`)}
      aria-labelledby="email-folders-title"
    >
      <Container className="section">
        <header className="section-intro ep-folders__header">
          <div>
            <p className="wa-section-label">
              <FolderOpenIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="email-folders-title" className="heading-section ep-folders__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div
          ref={boardRef}
          className="ep-folders__board"
          onMouseEnter={() => {
            hold.current.hover = true;
          }}
          onMouseLeave={() => {
            hold.current.hover = false;
          }}
        >
          <div className="ep-folders__toolbar">
            <p className="ep-folders__live">
              <SparklesIcon className="h-4 w-4" aria-hidden="true" />
              {phase === "reading" ? t("reading") : t("filesInto")}
            </p>
          </div>

          <div className="ep-folders__stage">
            <div
              id="email-folder-detail"
              role="tabpanel"
              aria-labelledby={`email-folder-tab-${active.id}`}
              key={active.id}
              className={cn(
                "ep-folders__mail",
                arrived && phase === "reading" && "ep-folders__arrive",
              )}
            >
              <p className="ep-folders__source">
                <SourceMark id={active.source} />
                {t(`sources.${active.source}`)}
              </p>
              <div>
                <p className="ep-folders__from">{t(`threads.${active.id}.from`)}</p>
                <p className="ep-folders__subject">{t(`threads.${active.id}.subject`)}</p>
                <p className="ep-folders__preview">{t(`threads.${active.id}.preview`)}</p>
              </div>
              {phase === "filed" ? (
                <div className={cn("ep-folders__dest", arrived && "ep-folders__arrive")}>
                  <FolderIcon className="h-4 w-4" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="ep-folders__dest-label">{t("filesInto")}</span>
                    <strong>{t(`threads.${active.id}.folder`)}</strong>
                  </span>
                </div>
              ) : (
                <p className="ep-folders__reading">
                  <SparklesIcon className="h-4 w-4" aria-hidden="true" />
                  {t("reading")}
                </p>
              )}
            </div>

            <div className="ep-folders__list" role="tablist" aria-label={t("listLabel")}>
              {THREADS.map(({ id, source }, rowIndex) => {
                const selected = id === active.id;
                const showFolder = !selected || phase === "filed";
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`email-folder-tab-${id}`}
                    aria-selected={selected}
                    aria-controls="email-folder-detail"
                    className={cn("ep-folders__row", selected && "is-on")}
                    onClick={() => {
                      setStep(rowIndex * 2 + 1);
                    }}
                  >
                    <SourceMark id={source} />
                    <span className="ep-folders__row-copy">
                      <small>{t(`threads.${id}.from`)}</small>
                      <span>{t(`threads.${id}.subject`)}</span>
                    </span>
                    <span className="ep-folders__folder">
                      {showFolder ? t(`threads.${id}.folder`) : t("reading")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <ul className="ep-folders__points">
          {POINTS.map(({ id, Icon }) => (
            <li key={id}>
              <Icon className="h-5 w-5" aria-hidden="true" />
              <h3>{t(`points.${id}.title`)}</h3>
              <p>{t(`points.${id}.body`)}</p>
            </li>
          ))}
        </ul>

        <p className="sr-only" aria-live="polite">
          {phase === "reading"
            ? `${t(`threads.${active.id}.from`)}. ${t("reading")}`
            : t(`status.${active.id}`)}
        </p>
      </Container>
    </section>
  );
}
