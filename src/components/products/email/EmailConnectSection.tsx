"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { GlobeIcon, LayersIcon, ServerIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import "./email-connect.css";

type Mode = "gmail" | "outlook" | "domain" | "smtp";

const MODES = [
  { id: "gmail", href: "/platforms/gmail#connect" },
  { id: "outlook", href: "/platforms/outlook#connect" },
  { id: "domain", href: "/platforms/email#connect" },
  { id: "smtp", href: "/platforms/email#connect" },
] as const satisfies ReadonlyArray<{ id: Mode; href: string }>;

const COMPARE_KEYS = ["access", "change", "fit"] as const;

type Step = { title: string; body: string };

const ICONS = {
  gmail: "/icons/platforms/gmail.png",
  outlook: "/icons/platforms/outlook.png",
} as const;

function ModeMark({ id, size }: { id: Mode; size: "sm" | "md" }) {
  const className = size === "sm" ? "h-4 w-4" : "h-7 w-7";

  if (id === "domain") {
    return <GlobeIcon className={className} aria-hidden="true" />;
  }

  if (id === "smtp") {
    return <ServerIcon className={className} aria-hidden="true" />;
  }

  return (
    <Image
      src={ICONS[id]}
      alt=""
      width={size === "sm" ? 16 : 28}
      height={size === "sm" ? 16 : 28}
      className={cn(className, "object-contain")}
      unoptimized
    />
  );
}

export function EmailConnectSection() {
  const t = useTranslations("EmailProductPage.connect");
  const [mode, setMode] = useState<Mode>("gmail");
  const [stepIndex, setStepIndex] = useState(0);
  const steps = t.raw(`steps.${mode}`) as Step[];
  const active = MODES.find((item) => item.id === mode) ?? MODES[0];

  useEffect(() => {
    setStepIndex(0);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const id = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % Math.max(steps.length, 1));
    }, 2200);
    return () => window.clearInterval(id);
  }, [mode, steps.length]);

  return (
    <section
      id="email-sources"
      className={cn(
        "wa-connect em-product-connect border-t border-line",
        `is-${mode}`,
      )}
      aria-labelledby="email-sources-title"
    >
      <Container className="section">
        <div className="wa-section-stack">
          <header className="section-intro mx-auto max-w-3xl text-center">
            <p className="wa-section-label">
              <LayersIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="email-sources-title" className="heading-section mt-3 text-balance">
              {t("title")}
            </h2>
            <p className="text-body mt-4 text-pretty">{t("subtitle")}</p>

            <div
              className="wa-connect__toggle mt-8"
              role="tablist"
              aria-label={t("toggleLabel")}
            >
              {MODES.map(({ id }) => {
                const selected = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    id={`email-source-tab-${id}`}
                    aria-selected={selected}
                    aria-controls="email-source-panel"
                    className={cn(
                      "wa-connect__tab",
                      `is-${id}`,
                      selected && "is-on",
                    )}
                    onClick={() => setMode(id)}
                  >
                    <ModeMark id={id} size="sm" />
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
            <div
              id="email-source-panel"
              role="tabpanel"
              aria-labelledby={`email-source-tab-${mode}`}
              className="wa-connect__panel"
            >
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
                      <span className={cn("wa-connect__num", `is-${mode}`)}>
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

              <div className={cn("wa-connect__visual", `is-${mode}`)} aria-hidden>
                <div className="wa-connect__flow">
                  <div className="wa-connect__node">
                    {mode === "domain" ? (
                      <span className="wa-connect__mark is-num">@</span>
                    ) : (
                      <ModeMark id={mode} size="md" />
                    )}
                    <span>{t(`visual.${mode}.source`)}</span>
                  </div>
                  <span className="wa-connect__bridge">
                    {t(`visual.${mode}.bridge`)}
                  </span>
                  <div className="wa-connect__node">
                    <span className="wa-connect__mark">O</span>
                    <span>{t("visual.inbox")}</span>
                  </div>
                  <p className="wa-connect__bubble">{t(`visual.${mode}.message`)}</p>
                </div>
              </div>
            </div>

            <div className="wa-connect__compare">
              <p className="wa-connect__label">{t("compare.label")}</p>
              {/* Static marketing comparison. data-grid is for operational records. */}
              <div className="wa-connect__table-wrap">
                <table className="wa-connect__table">
                  <thead>
                    <tr>
                      <th scope="col">
                        <span className="sr-only">{t("compare.label")}</span>
                      </th>
                      {MODES.map(({ id }) => (
                        <th
                          key={id}
                          scope="col"
                          className={cn(`is-${id}`, mode === id && "is-on")}
                        >
                          {t(`modes.${id}.short`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARE_KEYS.map((key) => (
                      <tr key={key}>
                        <th scope="row">{t(`compare.rows.${key}.label`)}</th>
                        {MODES.map(({ id }) => (
                          <td
                            key={id}
                            className={cn(`is-${id}`, mode === id && "is-on")}
                          >
                            {t(`compare.rows.${key}.${id}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="wa-connect__caption">{t(`compare.caption.${mode}`)}</p>
              <Link href={active.href} className="em-product-connect__cta">
                {t(`modes.${mode}.cta`)}
              </Link>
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
