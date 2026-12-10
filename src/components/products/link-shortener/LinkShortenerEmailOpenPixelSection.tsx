"use client";

import { useEffect, useState } from "react";
import {
  EyeIcon,
  Link2Icon,
  MailIcon,
  MousePointerClickIcon,
  RefreshCwIcon,
  SendIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";
import "./link-shortener-pixel.css";

const STEPS = [
  { id: "sent", width: 1, Icon: SendIcon },
  { id: "opened", width: 0.65, Icon: EyeIcon },
  { id: "clicked", width: 0.26, Icon: MousePointerClickIcon },
  { id: "repeat", width: 0.08, Icon: RefreshCwIcon },
] as const;

type StepId = (typeof STEPS)[number]["id"];

const STEP_BADGE = {
  sent: "primary-light",
  opened: "info-light",
  clicked: "success-light",
  repeat: "warning-light",
} as const;

const PIXEL_PATH = "/track/open/msg-7f3a2c91";

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduce(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  return reduce;
}

export function LinkShortenerEmailOpenPixelSection() {
  const t = useTranslations("LinkShortenerProductPage.pixel");
  const tHero = useTranslations("ProductHero");
  const reduce = usePrefersReducedMotion();
  const [step, setStep] = useState<StepId>("opened");
  const [opened, setOpened] = useState(true);
  const [pulse, setPulse] = useState(false);

  const simulateOpen = () => {
    setOpened(true);
    setStep("opened");
    if (reduce) return;
    setPulse(true);
    window.setTimeout(() => setPulse(false), 700);
  };

  const resetOpen = () => {
    setOpened(false);
    setStep("sent");
    setPulse(false);
  };

  return (
    <section
      id="link-shortener-pixel"
      className="ls-section ls-section--pixel border-t border-line"
      aria-labelledby="link-shortener-pixel-title"
    >
      <Container className="section">
        <div className="ls-stack">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <MailIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-pixel-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <div className="ls-widget ls-pixel" aria-label={t("widgetLabel")}>
            <div className="ls-pixel__meta">
              <div>
                <strong>{t("runTitle")}</strong>
                <p>{t("runMeta")}</p>
              </div>
              <Badge variant="info-light" radius="full">
                {t("runBadge")}
              </Badge>
            </div>

            <div className="ls-pixel__body">
              <article
                className={cn(
                  "ls-pixel__mail",
                  opened && "is-opened",
                  pulse && "is-pulse",
                )}
                aria-label={t("mailLabel")}
              >
                <header className="ls-pixel__mail-head">
                  <div>
                    <span>{t("toLabel")}</span>
                    <strong>{t("toValue")}</strong>
                  </div>
                  <Badge
                    variant={opened ? "success-light" : "outline"}
                    radius="full"
                  >
                    {opened ? t("statusOpened") : t("statusSent")}
                  </Badge>
                </header>

                <div className="ls-pixel__mail-row">
                  <span>{t("subjectLabel")}</span>
                  <strong>{t("subjectValue")}</strong>
                </div>

                <div className="ls-pixel__mail-body">
                  <p>{t("bodyLead")}</p>
                  <p className="ls-pixel__cta">
                    <Link2Icon aria-hidden="true" />
                    <code>{t("ctaUrl")}</code>
                  </p>
                </div>

                <div
                  className={cn("ls-pixel__pixel", opened && "is-on")}
                  aria-label={t("pixelLabel")}
                >
                  <span className="ls-pixel__dot" aria-hidden="true" />
                  <div className="ls-pixel__pixel-copy">
                    <strong>{t("pixelTitle")}</strong>
                    <code>{PIXEL_PATH}</code>
                    <p>{t("pixelHint")}</p>
                  </div>
                  <Badge variant={opened ? "success-light" : "outline"} radius="full">
                    1×1
                  </Badge>
                </div>

                <footer className="ls-pixel__mail-foot">
                  {opened ? (
                    <button
                      type="button"
                      className="ls-pixel__btn is-ghost"
                      onClick={resetOpen}
                    >
                      <RefreshCwIcon aria-hidden="true" />
                      {t("resetOpen")}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="ls-pixel__btn"
                      onClick={simulateOpen}
                    >
                      <EyeIcon aria-hidden="true" />
                      {t("simulateOpen")}
                    </button>
                  )}
                  <p>{t("simulateNote")}</p>
                </footer>
              </article>

              <div className="ls-pixel__funnel" aria-label={t("funnelLabel")}>
                <ul className="ls-pixel__steps" role="listbox" aria-label={t("funnelLabel")}>
                  {STEPS.map((item, index) => {
                    const on = step === item.id;
                    const Icon = item.Icon;
                    const selectedIndex = STEPS.findIndex((s) => s.id === step);
                    const progressIndex = opened
                      ? Math.max(selectedIndex, 1)
                      : 0;
                    const reached = index <= progressIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={on}
                          className={cn(
                            "ls-pixel__step",
                            on && "is-on",
                            reached && "is-reached",
                          )}
                          onClick={() => setStep(item.id)}
                        >
                          <span className="ls-pixel__step-icon" aria-hidden="true">
                            <Icon />
                          </span>
                          <span className="ls-pixel__step-copy">
                            <em>{t(`steps.${item.id}.label`)}</em>
                            <strong className="tabular-nums">
                              {t(`steps.${item.id}.count`)}
                            </strong>
                          </span>
                          <span className="ls-pixel__meter" aria-hidden="true">
                            <i style={{ width: `${Math.round(item.width * 100)}%` }} />
                          </span>
                          <span className="ls-pixel__badge">
                            <Badge variant={STEP_BADGE[item.id]} radius="full">
                              {t(`steps.${item.id}.share`)}
                            </Badge>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <p
                  key={step}
                  className="ls-pixel__note motion-reduce:animate-none"
                >
                  {t(`steps.${step}.detail`)}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <DemoRequestButton
                    placement="link-shortener-pixel"
                    source="link-shortener-pixel"
                    className="btn-primary"
                  >
                    {tHero("ctaPrimary")}
                  </DemoRequestButton>
                  <RegisterCtaLink
                    placement="link-shortener-pixel"
                    className="btn-secondary"
                  >
                    {tHero("ctaSecondary")}
                  </RegisterCtaLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
