"use client";

import { useState } from "react";
import { LayersIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { cn } from "@/lib/utils";

import "./messaging-panels.css";

type ModeId = "whatsapp" | "telegram" | "social" | "site";

const MODES = [
  { id: "whatsapp", icons: ["whatsapp-business"] },
  { id: "telegram", icons: ["telegram"] },
  { id: "social", icons: ["instagram"] },
  { id: "site", icons: ["webchat", "sms"] },
] as const satisfies ReadonlyArray<{ id: ModeId; icons: readonly string[] }>;

const PATHS: Record<ModeId, readonly [string, string]> = {
  whatsapp: ["cloud", "qr"],
  telegram: ["bot", "personal"],
  social: ["oauth", "inbox"],
  site: ["webchat", "sms"],
};

export function MessagingConnectSection() {
  const t = useTranslations("MessagingProductPage.connect");
  const [mode, setMode] = useState<ModeId>("whatsapp");
  const paths = PATHS[mode];

  return (
    <section
      id="messaging-connect"
      className="mp-panel border-t border-line"
      aria-labelledby="messaging-connect-title"
    >
      <Container className="section">
        <header className="section-intro mp-panel__header">
          <div>
            <p className="wa-section-label">
              <LayersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="messaging-connect-title" className="heading-section mp-panel__title mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="mp-panel__board">
          <div
            className="mp-panel__tabs is-4"
            role="tablist"
            aria-label={t("toggleLabel")}
          >
            {MODES.map((item) => {
              const selected = item.id === mode;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`messaging-connect-${item.id}`}
                  aria-selected={selected}
                  aria-controls="messaging-connect-panel"
                  className={cn("mp-panel__tab", selected && "is-on")}
                  onClick={() => setMode(item.id)}
                >
                  <span className="flex shrink-0 gap-1" aria-hidden="true">
                    {item.icons.map((icon) => (
                      <PlatformIcon
                        key={icon}
                        name={icon}
                        size={16}
                        frameClassName="h-5 w-5"
                      />
                    ))}
                  </span>
                  <span className="mp-panel__tab-copy">
                    <strong className="mp-panel__tab-label text-sm font-semibold">
                      {t(`modes.${item.id}.label`)}
                    </strong>
                    <span className="mt-0.5 block truncate text-xs text-ink-subtle">
                      {t(`modes.${item.id}.hint`)}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id="messaging-connect-panel"
            role="tabpanel"
            aria-labelledby={`messaging-connect-${mode}`}
            className="mp-panel__stage"
          >
            <div className="mp-panel__cards">
              {paths.map((path) => (
                <article key={path} className="mp-panel__card">
                  <h3 className="text-sm font-semibold">{t(`paths.${mode}.${path}.title`)}</h3>
                  <p className="mt-1 text-sm leading-6 text-ink-subtle">
                    {t(`paths.${mode}.${path}.body`)}
                  </p>
                </article>
              ))}
            </div>
            <div className="mp-panel__preview" aria-hidden="true">
              <p className="text-xs font-medium text-ink-subtle">{t("inbox")}</p>
              <p className="mp-panel__bubble text-sm leading-6">
                {t(`paths.${mode}.${paths[0]}.title`)}
                <span className="mt-1 block text-ink-subtle">
                  {t(`modes.${mode}.hint`)}
                </span>
              </p>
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
