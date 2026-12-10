import {
  BarChart3Icon,
  KeyRoundIcon,
  LayoutDashboardIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";

import "./link-shortener-sections.css";
import "./link-shortener-sso.css";

export function LinkShortenerSsoPortalSection() {
  const t = useTranslations("LinkShortenerProductPage.sso");

  return (
    <section
      id="link-shortener-sso"
      className="ls-section ls-section--sso border-t border-line"
      aria-labelledby="link-shortener-sso-title"
    >
      <Container className="section">
        <div className="ls-stack">
          <header className="section-intro ls-copy">
            <p className="wa-section-label">
              <KeyRoundIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="link-shortener-sso-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </header>

          <article className="ls-widget ls-visual-frame" aria-label={t("widgetLabel")}>
            <div className="relative overflow-hidden bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/80 px-6 py-10 dark:from-[#0f172a] dark:via-[#17153b] dark:to-[#0f172a] sm:px-10 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-30"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.28) 1px, transparent 0)",
                  backgroundSize: "24px 24px",
                }}
              />

              <div className="relative z-10 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)]">
                {/* Left Node: Admin Panel */}
                <div className="rounded-2xl border border-indigo-200/80 bg-white/90 p-5 shadow-lg shadow-indigo-500/5 backdrop-blur-md dark:border-indigo-400/25 dark:bg-slate-900/80 dark:shadow-xl">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-200/80 dark:bg-indigo-500/20 dark:text-indigo-300 dark:ring-indigo-400/30">
                      <LayoutDashboardIcon className="size-5" aria-hidden="true" />
                    </span>
                    <Badge variant="primary-light" radius="full" size="sm">
                      {t("steps.panel.badge")}
                    </Badge>
                  </div>
                  <p className="mt-4 text-sm font-semibold text-foreground">
                    {t("steps.panel.title")}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {t("steps.panel.body")}
                  </p>
                </div>

                {/* Center Bridge: Luminous SSO Key / Ticket */}
                <div className="flex flex-col items-center justify-center gap-2 py-2">
                  <div className="flex items-center gap-2">
                    <span className="hidden h-px w-8 bg-gradient-to-r from-transparent to-amber-400/80 md:block" />
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-indigo-100 text-amber-600 shadow-[0_0_24px_rgba(245,158,11,0.22)] ring-1 ring-amber-300/60 dark:from-amber-400/25 dark:to-indigo-500/30 dark:text-amber-300 dark:shadow-[0_0_28px_rgba(251,191,36,0.3)] dark:ring-amber-300/40">
                      <KeyRoundIcon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="hidden h-px w-8 bg-gradient-to-l from-transparent to-sky-400/80 md:block" />
                  </div>
                  <span className="rounded-full border border-indigo-200/80 bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-indigo-700 shadow-xs dark:border-indigo-400/25 dark:bg-slate-900/90 dark:text-indigo-200">
                    {t("steps.ticket.badge")}
                  </span>
                </div>

                {/* Right Node: Analytics Portal */}
                <div className="rounded-2xl border border-sky-200/80 bg-white/95 p-5 shadow-lg shadow-sky-500/5 backdrop-blur-md dark:border-sky-400/25 dark:bg-slate-900/85 dark:shadow-2xl">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600 ring-1 ring-sky-200/80 dark:bg-sky-500/20 dark:text-sky-300 dark:ring-sky-400/30">
                        <BarChart3Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-semibold text-foreground">
                        {t("steps.portal.title")}
                      </span>
                    </div>
                    <Badge variant="success-light" radius="full" size="sm">
                      {t("steps.portal.badge")}
                    </Badge>
                  </div>

                  {/* Clean vector analytics bars */}
                  <div className="mt-4 flex h-20 items-end gap-2 rounded-xl border border-slate-200/80 bg-slate-50/90 p-3 dark:border-white/5 dark:bg-slate-950/60" aria-hidden="true">
                    {[38, 62, 48, 84, 70, 95, 76, 88].map((h, i) => (
                      <span
                        key={i}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500/80 to-sky-400"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="ls-visual-overlay">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {t("accountTitle")}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {t("accountMeta")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="primary-light" radius="full" size="sm">
                  <ShieldCheckIcon className="mr-1 size-3" aria-hidden="true" />
                  {t("guarantees.plan.label")}
                </Badge>
                <Badge variant="info-light" radius="full" size="sm">
                  {t("accountBadge")}
                </Badge>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
