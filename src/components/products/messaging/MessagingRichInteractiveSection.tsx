"use client";

import { useState } from "react";
import { LayoutListIcon, MapPinIcon, MessagesSquareIcon, ShoppingBagIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./messaging-panels.css";

type ModeId = "replies" | "catalog" | "location";

const MODES = [
  { id: "replies", Icon: MessagesSquareIcon },
  { id: "catalog", Icon: ShoppingBagIcon },
  { id: "location", Icon: MapPinIcon },
] as const satisfies ReadonlyArray<{ id: ModeId; Icon: typeof LayoutListIcon }>;

export function MessagingRichInteractiveSection() {
  const t = useTranslations("MessagingProductPage.interactive");
  const [mode, setMode] = useState<ModeId>("replies");

  return (
    <section
      id="messaging-interactive"
      className="mp-panel border-t border-line"
      aria-labelledby="messaging-interactive-title"
    >
      <Container className="section">
        <header className="section-intro mp-panel__header">
          <div>
            <p className="wa-section-label">
              <LayoutListIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-interactive-title"
              className="heading-section mp-panel__title mt-3"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="mp-panel__board">
          <div className="mp-panel__tabs is-3" role="tablist" aria-label={t("toggleLabel")}>
            {MODES.map(({ id, Icon }) => {
              const selected = id === mode;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`messaging-interactive-${id}`}
                  aria-selected={selected}
                  aria-controls="messaging-interactive-panel"
                  className={cn("mp-panel__tab justify-center", selected && "is-on")}
                  onClick={() => setMode(id)}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate text-sm font-semibold">{t(`modes.${id}`)}</span>
                </button>
              );
            })}
          </div>

          <div
            id="messaging-interactive-panel"
            role="tabpanel"
            aria-labelledby={`messaging-interactive-${mode}`}
            className="mp-panel__stage"
          >
            <article className="mp-panel__card">
              <h3 className="text-sm font-semibold">{t(`${mode}.title`)}</h3>
              <p className="mt-1 text-sm leading-6 text-ink-subtle">{t(`${mode}.body`)}</p>
            </article>

            <div className="mp-panel__preview" aria-hidden="true">
              <p className="text-xs font-medium text-ink-subtle">{t("customer")}</p>
              {mode === "replies" ? (
                <div className="mp-panel__bubble">
                  <p className="text-sm leading-6">{t("replies.prompt")}</p>
                  <div className="mp-panel__actions mt-3">
                    <span className="mp-panel__chip text-sm">{t("replies.one")}</span>
                    <span className="mp-panel__chip text-sm">{t("replies.two")}</span>
                    <span className="mp-panel__chip text-sm">{t("replies.three")}</span>
                  </div>
                </div>
              ) : null}
              {mode === "catalog" ? (
                <div className="mp-panel__bubble">
                  <p className="text-sm font-semibold">{t("catalog.product")}</p>
                  <p className="mt-1 text-sm tabular-nums">{t("catalog.price")}</p>
                  <p className="mt-1 text-xs text-ink-subtle">{t("catalog.note")}</p>
                  <span className="mp-panel__chip mt-3 inline-block text-sm font-medium">
                    {t("catalog.cta")}
                  </span>
                </div>
              ) : null}
              {mode === "location" ? (
                <div className="mp-panel__bubble">
                  <p className="inline-flex items-center gap-2 text-sm font-semibold">
                    <MapPinIcon className="h-4 w-4" aria-hidden="true" />
                    {t("location.place")}
                  </p>
                  <p className="mt-1 text-xs text-ink-subtle">{t("location.note")}</p>
                  <p className="mt-3 text-sm text-ink-subtle">{t("location.media")}</p>
                </div>
              ) : null}
            </div>
          </div>

          <p className="sr-only" aria-live="polite">
            {t(`status.${mode}`)}
          </p>
        </div>
      </Container>
    </section>
  );
}
