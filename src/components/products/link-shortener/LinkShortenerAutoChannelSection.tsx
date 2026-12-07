"use client";

import { useState } from "react";
import { Link2Icon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";

const CHANNELS = ["email", "text"] as const;
const KEEPS = {
  email: ["unsubscribe", "variable", "mailto"],
  text: ["variable", "tel"],
} as const;

type ChannelId = (typeof CHANNELS)[number];

export function LinkShortenerAutoChannelSection() {
  const t = useTranslations("LinkShortenerProductPage.channels");
  const [channel, setChannel] = useState<ChannelId>("email");

  return (
    <section
      id="link-shortener-channels"
      className="ls-section border-t border-line"
      aria-labelledby="link-shortener-channels-title"
    >
      <Container className="section">
        <div className="ls-split">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <Link2Icon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-channels-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-board">
            <div className="ls-tabs" role="tablist" aria-label={t("tabsLabel")}>
              {CHANNELS.map((id) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  className={cn(channel === id && "is-on")}
                  aria-selected={channel === id}
                  onClick={() => setChannel(id)}
                >
                  {t(`tabs.${id}`)}
                </button>
              ))}
            </div>
            <div key={channel} className="ls-panel ls-pair" role="tabpanel">
              <div className="ls-draft">
                <span>{t("original")}</span>
                <p>{t(`drafts.${channel}.original`)}</p>
              </div>
              <div className="ls-draft is-out">
                <span>{t("sent")}</span>
                <p>{t(`drafts.${channel}.sent`)}</p>
              </div>
            </div>
            <ul className="ls-keeps" aria-label={t("keepsLabel")}>
              {KEEPS[channel].map((id) => (
                <li key={id}>{t(`keeps.${id}`)}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
