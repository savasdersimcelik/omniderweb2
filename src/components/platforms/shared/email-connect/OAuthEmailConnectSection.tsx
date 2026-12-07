"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Building2Icon, LayersIcon, MailIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

export type OAuthEmailNamespace = "PlatformGmail" | "PlatformOutlook";
export type OAuthConnectMode = "primary" | "secondary";

type Step = { title: string; body: string };

const COMPARE_KEYS = ["setup", "dns", "fit"] as const;

type OAuthEmailConnectSectionProps = {
  namespace: OAuthEmailNamespace;
  titleId: string;
  sectionClassName: string;
  iconSrc: string;
};

/**
 * Shared interactive OAuth onboarding section for Gmail and Outlook platform pages.
 */
export function OAuthEmailConnectSection({
  namespace,
  titleId,
  sectionClassName,
  iconSrc,
}: OAuthEmailConnectSectionProps) {
  const t = useTranslations(`${namespace}.connect`);
  const [mode, setMode] = useState<OAuthConnectMode>("primary");
  const [stepIndex, setStepIndex] = useState(0);
  const steps = t.raw(`steps.${mode}`) as Step[];

  useEffect(() => {
    const id = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % Math.max(steps.length, 1));
    }, 2200);
    return () => window.clearInterval(id);
  }, [mode, steps.length]);

  return (
    <section
      id="connect"
      className={cn("wa-connect border-t border-line", sectionClassName)}
      aria-labelledby={titleId}
    >
      <Container className="section">
        <div className="wa-section-stack">
          <header className="section-intro mx-auto max-w-3xl text-center">
            <p className="wa-section-label">
              <LayersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id={titleId} className="heading-section mt-3 text-balance">
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <div
              className="wa-connect__toggle mt-8"
              role="tablist"
              aria-label={t("toggleLabel")}
            >
              {(["primary", "secondary"] as const).map((id) => {
                const Icon = id === "primary" ? Building2Icon : MailIcon;
                const selected = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className={cn(
                      "wa-connect__tab",
                      id === "primary" ? "is-coex" : "is-cloud",
                      selected && "is-on",
                    )}
                    onClick={() => {
                      setMode(id);
                      setStepIndex(0);
                    }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span className="min-w-0 text-left">
                      <strong className="block text-sm font-semibold">
                        {t(`modes.${id}.short`)}
                      </strong>
                      <span className="mt-0.5 block text-xs leading-4 text-ink-subtle">
                        {t(`modes.${id}.title`)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </header>

          <div className="wa-connect__widget mt-10">
            <div className="wa-connect__panel">
              <div className="wa-connect__steps">
                <p className="wa-connect__label">{t("stepsLabel")}</p>
                <ol className="wa-connect__list">
                  {steps.map((step, index) => (
                    <li
                      key={`${mode}-${step.title}`}
                      className={cn(
                        "wa-connect__step",
                        index === stepIndex && "is-active",
                        index < stepIndex && "is-done",
                      )}
                    >
                      <span
                        className={cn(
                          "wa-connect__num",
                          mode === "primary" ? "is-coex" : "is-cloud",
                        )}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink">
                          {step.title}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-ink-subtle">
                          {step.body}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="wa-connect__visual" aria-hidden="true">
                <div className="wa-connect__flow">
                  <div className="wa-connect__node">
                    <Image
                      src={iconSrc}
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                      unoptimized
                    />
                    <span>{t(`visual.${mode}`)}</span>
                  </div>
                  <span className="wa-connect__bridge">{t("visual.bridge")}</span>
                  <div className="wa-connect__node">
                    <span className="wa-connect__mark">O</span>
                    <span>{t("visual.inbox")}</span>
                  </div>
                  <p className="wa-connect__bubble">{t("visual.message")}</p>
                </div>
              </div>
            </div>

            <div className="wa-connect__compare">
              <p className="wa-connect__label">{t("compare.label")}</p>
              <div className="wa-connect__table-wrap">
                <table className="wa-connect__table">
                  <thead>
                    <tr>
                      <th scope="col">
                        <span className="sr-only">{t("compare.label")}</span>
                      </th>
                      <th
                        scope="col"
                        className={cn(mode === "primary" && "is-on")}
                      >
                        {t("modes.primary.title")}
                      </th>
                      <th
                        scope="col"
                        className={cn(mode === "secondary" && "is-on")}
                      >
                        {t("modes.secondary.title")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_KEYS.map((key) => (
                      <tr key={key}>
                        <th scope="row">{t(`compare.rows.${key}.label`)}</th>
                        <td className={cn(mode === "primary" && "is-on")}>
                          {t(`compare.rows.${key}.primary`)}
                        </td>
                        <td className={cn(mode === "secondary" && "is-on")}>
                          {t(`compare.rows.${key}.secondary`)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="wa-connect__caption">
                {t(`compare.caption.${mode}`)}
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
