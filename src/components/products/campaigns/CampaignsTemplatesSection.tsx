"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FileTextIcon,
  ImageIcon,
  MailIcon,
  MicIcon,
  PaperclipIcon,
  SparklesIcon,
  VariableIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./campaigns-sections.css";
import "./campaigns-templates.css";

const CHANNELS = [
  { id: "whatsapp", kind: "icon", src: "/icons/platforms/whatsapp.png" },
  { id: "email", kind: "mail" },
  { id: "sms", kind: "icon", src: "/icons/platforms/sms.png" },
  { id: "voice", kind: "mic" },
] as const;

const VARS = ["name", "code"] as const;
const POINTS = ["channels", "variables", "preview"] as const;
const ATTACHMENTS = ["pdf", "image"] as const;
const WAVE = [6, 14, 9, 18, 11, 16, 8, 15, 10, 17, 7, 13] as const;

type ChannelId = (typeof CHANNELS)[number]["id"];
type VarId = (typeof VARS)[number];

const BADGE_VARIANT = {
  whatsapp: "success-light",
  email: "info-light",
  sms: "warning-light",
  voice: "primary-light",
} as const;

function Token({
  label,
  value,
  filled,
}: {
  label: string;
  value: string;
  filled: boolean;
}) {
  return (
    <span className={cn("cp-tpl-token", filled ? "is-filled" : "is-var")}>
      {filled ? value : `{{${label}}}`}
    </span>
  );
}

function VoiceWave({ label }: { label: string }) {
  return (
    <span className="cp-tpl-voice__bars is-on" role="img" aria-label={label}>
      {WAVE.map((height, index) => (
        <i key={index} style={{ height: `${height}px` }} />
      ))}
    </span>
  );
}

export function CampaignsTemplatesSection() {
  const t = useTranslations("CampaignsProductPage.templates");
  const tHero = useTranslations("ProductHero");
  const [channel, setChannel] = useState<ChannelId>("whatsapp");
  const [filled, setFilled] = useState(true);
  const [activeVars, setActiveVars] = useState<Record<VarId, boolean>>({
    name: true,
    code: true,
  });

  const nameFilled = filled && activeVars.name;
  const codeFilled = filled && activeVars.code;
  const nameLabel = t("vars.name");
  const codeLabel = t("vars.code");
  const nameValue = t("samples.name");
  const codeValue = t("samples.code");

  const richTokens = {
    name: () => (
      <Token
        key="name"
        label={nameLabel}
        value={nameValue}
        filled={nameFilled}
      />
    ),
    code: () => (
      <Token
        key="code"
        label={codeLabel}
        value={codeValue}
        filled={codeFilled}
      />
    ),
  };

  const toggleVar = (id: VarId) => {
    setActiveVars((current) => ({ ...current, [id]: !current[id] }));
    setFilled(true);
  };

  const toggleFilled = () => {
    setFilled((value) => {
      const next = !value;
      if (next) setActiveVars({ name: true, code: true });
      return next;
    });
  };

  return (
    <section
      id="campaigns-templates"
      className="cp-section cp-section--templates border-t border-line"
      aria-labelledby="campaigns-templates-title"
    >
      <Container className="section">
        <div className="cp-split cp-split--widget-lead">
          <header className="section-intro cp-copy">
            <p className="wa-section-label">
              <FileTextIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="campaigns-templates-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
            <ul className="cp-tpl-points">
              {POINTS.map((id) => (
                <li key={id}>
                  <span className="cp-tpl-points__dot" aria-hidden="true" />
                  <span>
                    <strong>{t(`points.${id}.title`)}</strong>
                    <span>{t(`points.${id}.blurb`)}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-2">
              <DemoRequestButton
                placement="campaigns-templates"
                source="campaigns-templates"
                className="btn-primary"
              >
                {tHero("ctaPrimary")}
              </DemoRequestButton>
              <RegisterCtaLink
                placement="campaigns-templates"
                className="btn-secondary"
              >
                {tHero("ctaSecondary")}
              </RegisterCtaLink>
            </div>
          </header>

          <div className="cp-widget cp-tpl" aria-label={t("widgetLabel")}>
            <div
              className="cp-tpl-channels"
              role="tablist"
              aria-label={t("tabsLabel")}
            >
              {CHANNELS.map((item) => {
                const active = channel === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={cn("cp-tpl-channel", active && "is-on")}
                    onClick={() => setChannel(item.id)}
                  >
                    {item.kind === "icon" ? (
                      <Image
                        src={item.src}
                        alt=""
                        width={16}
                        height={16}
                        className="cp-tpl-channel__icon"
                        unoptimized
                      />
                    ) : item.kind === "mail" ? (
                      <MailIcon aria-hidden="true" />
                    ) : (
                      <MicIcon aria-hidden="true" />
                    )}
                    <span>{t(`tabs.${item.id}`)}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={channel}
              role="tabpanel"
              className="cp-tpl-panel motion-reduce:animate-none"
            >
              <div className="cp-tpl-panel__head">
                <div>
                  <strong>{t(`${channel}.panelTitle`)}</strong>
                  <p>{t(`${channel}.panelHint`)}</p>
                </div>
                <Badge variant={BADGE_VARIANT[channel]} radius="full">
                  {t(`${channel}.badge`)}
                </Badge>
              </div>

              <div className="cp-tpl-vars">
                <span className="cp-tpl-vars__label">
                  <VariableIcon aria-hidden="true" />
                  {t("varsLabel")}
                </span>
                <div className="cp-tpl-vars__chips">
                  {VARS.map((id) => {
                    const on = filled && activeVars[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        className={cn("cp-tpl-chip", on && "is-on")}
                        aria-pressed={on}
                        onClick={() => toggleVar(id)}
                      >
                        {on ? (
                          <>
                            <SparklesIcon aria-hidden="true" />
                            {t(`samples.${id}`)}
                          </>
                        ) : (
                          `{{${t(`vars.${id}`)}}}`
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {channel === "whatsapp" ? (
                <article className="cp-tpl-wa" aria-label={t("previewLabel")}>
                  <header className="cp-tpl-wa__head">
                    <Image
                      src="/icons/platforms/whatsapp.png"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                    />
                    <div>
                      <strong>{t("whatsapp.templateName")}</strong>
                      <span>{t("whatsapp.category")}</span>
                    </div>
                  </header>
                  <div className="cp-tpl-wa__bubble">
                    <p>{t.rich("whatsapp.body", richTokens)}</p>
                    <time dateTime="10:30">{t("whatsapp.time")}</time>
                  </div>
                </article>
              ) : null}

              {channel === "email" ? (
                <article className="cp-tpl-mail" aria-label={t("previewLabel")}>
                  <div className="cp-tpl-mail__row">
                    <span>{t("email.toLabel")}</span>
                    <strong>{t("email.toValue")}</strong>
                  </div>
                  <div className="cp-tpl-mail__row">
                    <span>{t("email.subjectLabel")}</span>
                    <strong>{t.rich("email.subject", richTokens)}</strong>
                  </div>
                  <p className="cp-tpl-mail__body">
                    {t.rich("email.body", richTokens)}
                  </p>
                  <ul className="cp-tpl-mail__files">
                    {ATTACHMENTS.map((id) => (
                      <li key={id}>
                        {id === "pdf" ? (
                          <PaperclipIcon aria-hidden="true" />
                        ) : (
                          <ImageIcon aria-hidden="true" />
                        )}
                        <span>{t(`email.files.${id}`)}</span>
                        <em>{t(`email.files.${id}Size`)}</em>
                      </li>
                    ))}
                  </ul>
                </article>
              ) : null}

              {channel === "sms" ? (
                <article className="cp-tpl-sms" aria-label={t("previewLabel")}>
                  <header className="cp-tpl-sms__head">
                    <Image
                      src="/icons/platforms/sms.png"
                      alt=""
                      width={18}
                      height={18}
                      unoptimized
                    />
                    <div>
                      <strong>{t("sms.sender")}</strong>
                      <span>{t("sms.meta")}</span>
                    </div>
                  </header>
                  <div className="cp-tpl-sms__bubble">
                    <p>{t.rich("sms.body", richTokens)}</p>
                    <time dateTime="10:30">{t("sms.time")}</time>
                  </div>
                  <p className="cp-tpl-sms__limit">{t("sms.limit")}</p>
                </article>
              ) : null}

              {channel === "voice" ? (
                <article className="cp-tpl-voice" aria-label={t("previewLabel")}>
                  <header className="cp-tpl-voice__head">
                    <span className="cp-tpl-voice__avatar" aria-hidden="true">
                      <MicIcon />
                    </span>
                    <div>
                      <strong>{t("voice.callTitle")}</strong>
                      <span>{t("voice.callMeta")}</span>
                    </div>
                    <em>{t("voice.duration")}</em>
                  </header>
                  <VoiceWave label={t("voice.waveLabel")} />
                  <p className="cp-tpl-voice__script">
                    {t.rich("voice.body", richTokens)}
                  </p>
                </article>
              ) : null}
            </div>

            <div className="cp-tpl-foot">
              <div>
                <strong>{t("recipient", { name: nameValue })}</strong>
                <p>{filled ? t("filledHint") : t("tokenHint")}</p>
              </div>
              <button
                type="button"
                className={cn("cp-tpl-toggle", filled && "is-on")}
                aria-pressed={filled}
                onClick={toggleFilled}
              >
                {filled ? t("showTokens") : t("fillValues")}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
