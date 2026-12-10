"use client";

import { useState } from "react";
import {
  BotIcon,
  Building2Icon,
  InboxIcon,
  MessageCircleIcon,
  RouteIcon,
  SendIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";
import "./campaigns-routing.css";

const OPTIONS = [
  "channel",
  "bot",
  "department",
  "agent",
  "public",
] as const;

type OptionId = (typeof OPTIONS)[number];

const OPTION_ICON = {
  channel: MessageCircleIcon,
  bot: BotIcon,
  department: Building2Icon,
  agent: UserIcon,
  public: UsersIcon,
} as const;

const BADGE_VARIANT = {
  channel: "outline",
  bot: "primary-light",
  department: "info-light",
  agent: "success-light",
  public: "warning-light",
} as const;

const THREADS = ["t1", "t2"] as const;

export function CampaignsRoutingSection() {
  const t = useTranslations("CampaignsProductPage.routing");
  const [option, setOption] = useState<OptionId>("department");
  const Icon = OPTION_ICON[option];

  return (
    <section
      id="campaigns-routing"
      className="cp-section cp-section--routing border-t border-line"
      aria-labelledby="campaigns-routing-title"
    >
      <Container className="section">
        <div className="cp-stack">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <RouteIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-routing-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="cp-widget cp-route" aria-label={t("widgetLabel")}>
            <ol className="cp-route-journey" aria-label={t("journeyLabel")}>
              <li>
                <span className="cp-route-journey__icon" aria-hidden="true">
                  <SendIcon />
                </span>
                <span>
                  <strong>{t("journey.sendTitle")}</strong>
                  <em>{t("journey.sendHint")}</em>
                </span>
              </li>
              <li aria-hidden="true" className="cp-route-journey__rail" />
              <li>
                <span className="cp-route-journey__icon" aria-hidden="true">
                  <MessageCircleIcon />
                </span>
                <span>
                  <strong>{t("journey.replyTitle")}</strong>
                  <em>{t("journey.replyHint")}</em>
                </span>
              </li>
              <li aria-hidden="true" className="cp-route-journey__rail" />
              <li className="is-live">
                <span className="cp-route-journey__icon" aria-hidden="true">
                  <InboxIcon />
                </span>
                <span>
                  <strong>{t("journey.landTitle")}</strong>
                  <em>{t(`options.${option}`)}</em>
                </span>
              </li>
            </ol>

            <div className="cp-route-body">
              <div
                className="cp-route-modes"
                role="radiogroup"
                aria-label={t("optionsLabel")}
              >
                {OPTIONS.map((id) => {
                  const ModeIcon = OPTION_ICON[id];
                  const active = option === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={cn("cp-route-mode", active && "is-on")}
                      onClick={() => setOption(id)}
                    >
                      <ModeIcon aria-hidden="true" />
                      <span>
                        <strong>{t(`options.${id}`)}</strong>
                        <em>{t(`hints.${id}`)}</em>
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                key={option}
                className="cp-route-dest motion-reduce:animate-none"
                role="region"
                aria-label={t("destinationLabel")}
              >
                <div className="cp-route-dest__head">
                  <div className="cp-route-dest__title">
                    <span className="cp-route-dest__glyph" aria-hidden="true">
                      <Icon />
                    </span>
                    <div>
                      <strong>{t(`destination.${option}.title`)}</strong>
                      <p>{t(`destination.${option}.subtitle`)}</p>
                    </div>
                  </div>
                  <Badge variant={BADGE_VARIANT[option]} radius="full">
                    {t(`destination.${option}.badge`)}
                  </Badge>
                </div>

                {option === "department" || option === "agent" ? (
                  <div className="cp-route-chip">
                    <span>{t(`destination.${option}.chipLabel`)}</span>
                    <strong>{t(`destination.${option}.chipValue`)}</strong>
                  </div>
                ) : null}

                <div className="cp-route-inbox">
                  <div className="cp-route-inbox__bar">
                    <strong>{t(`destination.${option}.inboxTitle`)}</strong>
                    <span>{t(`destination.${option}.inboxMeta`)}</span>
                  </div>
                  <ul className="cp-route-threads">
                    {THREADS.map((id) => (
                      <li
                        key={id}
                        className={cn(
                          id === "t1" && "is-active",
                          option === "public" && id === "t1" && "is-pool",
                        )}
                      >
                        <span
                          className="cp-route-threads__avatar"
                          aria-hidden="true"
                        >
                          {t(`destination.${option}.threads.${id}.initials`)}
                        </span>
                        <span className="cp-route-threads__meta">
                          <strong>
                            {t(`destination.${option}.threads.${id}.name`)}
                          </strong>
                          <em>
                            {t(`destination.${option}.threads.${id}.preview`)}
                          </em>
                        </span>
                        <span className="cp-route-threads__time">
                          {t(`destination.${option}.threads.${id}.time`)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {option === "bot" ? (
                    <p className="cp-route-bot">
                      <BotIcon aria-hidden="true" />
                      {t("destination.bot.typing")}
                    </p>
                  ) : null}
                </div>

                <p className="cp-route-detail">{t(`details.${option}`)}</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
