"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  FileTextIcon,
  ForwardIcon,
  GlobeIcon,
  PaperclipIcon,
  PenLineIcon,
  ReplyIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./email-composer.css";

type SourceId = "gmail" | "outlook" | "domain";
type TemplateId = "plain" | "quote";

const SOURCES = ["gmail", "outlook", "domain"] as const satisfies ReadonlyArray<SourceId>;
const THREAD = [
  { id: "inbound", Icon: PenLineIcon },
  { id: "reply", Icon: ReplyIcon },
  { id: "forward", Icon: ForwardIcon },
] as const;
const POINTS = ["templates", "mime", "thread"] as const;

const SOURCE_ICONS = {
  gmail: "/icons/platforms/gmail.png",
  outlook: "/icons/platforms/outlook.png",
} as const;

function SourceMark({ id }: { id: SourceId }) {
  if (id === "domain") {
    return <GlobeIcon aria-hidden="true" />;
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

export function EmailComposerSection() {
  const t = useTranslations("EmailProductPage.composer");
  const [source, setSource] = useState<SourceId>("domain");
  const [template, setTemplate] = useState<TemplateId>("plain");
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    if (!pickerOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pickerOpen]);

  return (
    <section
      id="email-composer"
      className={cn("ep-compose border-t border-line", `is-${source}`)}
      aria-labelledby="email-composer-title"
    >
      <Container className="section">
        <header className="section-intro ep-compose__header">
          <div>
            <p className="wa-section-label">
              <PenLineIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="email-composer-title" className="heading-section ep-compose__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="ep-compose__board">
          <article className="ep-compose__sheet" aria-label={t("sheetLabel")}>
            <div className="ep-compose__field">
              <p className="ep-compose__kicker">{t("fields.from")}</p>
              <div className="ep-compose__sources" role="radiogroup" aria-label={t("fields.from")}>
                {SOURCES.map((id) => {
                  const selected = id === source;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      className={cn("ep-compose__source", selected && "is-on")}
                      onClick={() => setSource(id)}
                    >
                      <SourceMark id={id} />
                      <span>{t(`sources.${id}`)}</span>
                    </button>
                  );
                })}
              </div>
              <p className="ep-compose__value">{t(`from.${source}`)}</p>
            </div>

            <dl className="ep-compose__meta">
              <div>
                <dt>{t("fields.to")}</dt>
                <dd>{t("to")}</dd>
              </div>
              <div>
                <dt>{t("fields.cc")}</dt>
                <dd>{t("cc")}</dd>
              </div>
              <div>
                <dt>{t("fields.subject")}</dt>
                <dd>{t("subject")}</dd>
              </div>
            </dl>

            <div className="ep-compose__editor">
              <div className="ep-compose__toolbar">
                <div className="ep-compose__marks" aria-hidden="true">
                  <span>B</span>
                  <span>I</span>
                  <span>•</span>
                </div>
                <div className="ep-compose__picker">
                  <button
                    type="button"
                    className="ep-compose__template"
                    aria-expanded={pickerOpen}
                    aria-controls="email-composer-templates"
                    onClick={() => setPickerOpen((open) => !open)}
                  >
                    <FileTextIcon aria-hidden="true" />
                    {t("template")}
                  </button>
                  {pickerOpen ? (
                    <div
                      id="email-composer-templates"
                      role="listbox"
                      aria-label={t("template")}
                      className="ep-compose__menu"
                    >
                      {(["plain", "quote"] as const).map((id) => (
                        <button
                          key={id}
                          type="button"
                          role="option"
                          aria-selected={template === id}
                          className={cn("ep-compose__option", template === id && "is-on")}
                          onClick={() => {
                            setTemplate(id);
                            setPickerOpen(false);
                          }}
                        >
                          {t(`templates.${id}`)}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
              <p className="ep-compose__body">{t(`bodies.${template}`)}</p>
            </div>

            <ul className="ep-compose__files" aria-label={t("attachmentsLabel")}>
              {(["invoice", "brief"] as const).map((id) => (
                <li key={id}>
                  <PaperclipIcon aria-hidden="true" />
                  {t(`attachments.${id}`)}
                </li>
              ))}
            </ul>
          </article>

          <article className="ep-compose__thread" aria-label={t("threadLabel")}>
            <p className="ep-compose__kicker">{t("threadLabel")}</p>
            <ol>
              {THREAD.map(({ id, Icon }) => (
                <li key={id}>
                  <Icon aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="ep-compose__kind">{t(`thread.${id}.kind`)}</p>
                    <p className="ep-compose__line">{t(`thread.${id}.text`)}</p>
                  </div>
                  <time>{t(`thread.${id}.time`)}</time>
                </li>
              ))}
            </ol>
          </article>
        </div>

        <ul className="ep-compose__points">
          {POINTS.map((id) => (
            <li key={id}>
              <h3>{t(`points.${id}.title`)}</h3>
              <p>{t(`points.${id}.body`)}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
