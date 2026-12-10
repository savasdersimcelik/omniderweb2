"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRightIcon,
  Link2Icon,
  MousePointerClickIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { RegisterCtaLink } from "@/components/cta";
import { DemoRequestButton } from "@/components/demo";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { ButtonGroup } from "@/components/ui/button-group";
import { getPlatformIconSrc, type PlatformIconId } from "@/config/platforms";
import { cn } from "@/lib/utils";

import "./link-shortener-sections.css";
import "./link-shortener-contacts.css";

const CONTACTS = [
  { id: "ahmet", bucket: "clicked", channel: "whatsapp" },
  { id: "selin", bucket: "opened", channel: "email" },
  { id: "mert", bucket: "silent", channel: "email" },
] as const;

type ContactId = (typeof CONTACTS)[number]["id"];
type BucketId = (typeof CONTACTS)[number]["bucket"];

const BUCKET_BADGE: Record<BucketId, "success-light" | "warning-light" | "outline"> = {
  clicked: "success-light",
  opened: "warning-light",
  silent: "outline",
};

export function LinkShortenerContactAttributionSection() {
  const t = useTranslations("LinkShortenerProductPage.contacts");
  const tHero = useTranslations("ProductHero");
  const [selected, setSelected] = useState<ContactId>("ahmet");

  const active = CONTACTS.find((c) => c.id === selected) ?? CONTACTS[0];
  const activeIcon = getPlatformIconSrc(active.channel as PlatformIconId);

  return (
    <section
      id="link-shortener-contacts"
      className="ls-section ls-section--contacts border-t border-line"
      aria-labelledby="link-shortener-contacts-title"
    >
      <Container className="section">
        <div className="ls-split">
          <div className="flex flex-col gap-6 min-w-0">
            <header className="section-intro ls-copy">
              <p className="wa-section-label">
                <MousePointerClickIcon aria-hidden="true" />
                {t("eyebrow")}
              </p>
              <h2 id="link-shortener-contacts-title" className="heading-section">
                {t("title")}
              </h2>
              <p className="text-body text-pretty">{t("subtitle")}</p>
            </header>

            <ButtonGroup
              className="ls-attr__people-group"
              role="tablist"
              aria-label={t("listLabel")}
            >
              {CONTACTS.map((person) => {
                const on = person.id === active.id;
                const icon = getPlatformIconSrc(person.channel as PlatformIconId);
                return (
                  <button
                    key={person.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setSelected(person.id)}
                    className={cn(
                      "ls-attr__person-btn inline-flex min-w-0 items-center justify-center gap-1.5 border px-2.5 py-2 text-left text-xs font-semibold transition-colors cursor-pointer",
                      on
                        ? "border-violet-500/60 bg-violet-50 text-violet-950 z-10 dark:border-violet-400/50 dark:bg-violet-950/50 dark:text-violet-100"
                        : "border-line bg-surface text-foreground hover:border-violet-300 dark:hover:border-violet-700",
                    )}
                  >
                    {icon ? (
                      <Image
                        src={icon}
                        alt=""
                        width={14}
                        height={14}
                        unoptimized
                        className="size-3.5 shrink-0"
                      />
                    ) : null}
                    <span className="truncate">{t(`rows.${person.id}.name`)}</span>
                    <Badge
                      variant={BUCKET_BADGE[person.bucket]}
                      radius="full"
                      size="sm"
                      className="shrink-0"
                    >
                      {t(`filters.${person.bucket}`)}
                    </Badge>
                  </button>
                );
              })}
            </ButtonGroup>

            {/* Clean single-card attribution summary */}
            <div className="rounded-2xl border border-line bg-surface/90 p-5 shadow-sm backdrop-blur-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-sm font-bold text-violet-700 dark:text-violet-300">
                    {t(`rows.${active.id}.initials`)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {t(`rows.${active.id}.name`)}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {t(`rows.${active.id}.summary`)}
                    </p>
                  </div>
                </div>
                <code className="inline-flex items-center gap-1.5 rounded-full border border-line bg-muted/50 px-3 py-1 font-mono text-[11px] text-foreground">
                  <Link2Icon className="size-3 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                  {t(`rows.${active.id}.shortUrl`)}
                </code>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground">{t("opens")}</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-foreground">
                    {t(`rows.${active.id}.opens`)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground">{t("clicks")}</p>
                  <p className="mt-0.5 text-base font-semibold tabular-nums text-foreground">
                    {t(`rows.${active.id}.clicks`)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-muted-foreground">{t("last")}</p>
                  <p className="mt-0.5 truncate text-xs font-medium text-foreground">
                    {t(`rows.${active.id}.last`)}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <DemoRequestButton
                placement="link-shortener-contacts"
                source="link-shortener-contacts"
                className="btn-primary"
              >
                {tHero("ctaPrimary")}
              </DemoRequestButton>
              <RegisterCtaLink
                placement="link-shortener-contacts"
                className="btn-secondary"
              >
                {tHero("ctaSecondary")}
              </RegisterCtaLink>
            </div>
          </div>

          {/* Right column: Editorial visual showcase */}
          <article className="ls-widget ls-visual-frame" aria-label={t("chainLabel")}>
            <Image
              src="/images/products/link-shortener/contact-attribution-scene.jpg"
              alt={t("chainLabel")}
              width={1200}
              height={900}
              className="w-full object-cover"
            />
            <div className="ls-visual-overlay">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-foreground">
                <span className="text-muted-foreground">{t("chain.campaign.value")}</span>
                <ArrowRightIcon className="size-3 text-muted-foreground" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  {activeIcon ? (
                    <Image
                      src={activeIcon}
                      alt=""
                      width={14}
                      height={14}
                      unoptimized
                      className="ls-visual-overlay__icon"
                    />
                  ) : null}
                  {t(`rows.${active.id}.channel`)}
                </span>
                <ArrowRightIcon className="size-3 text-muted-foreground" aria-hidden="true" />
                <span className="font-semibold text-violet-700 dark:text-violet-300">
                  {t(`rows.${active.id}.name`)}
                </span>
              </div>
              <Badge variant={BUCKET_BADGE[active.bucket]} radius="full" size="sm">
                {t(`filters.${active.bucket}`)}
              </Badge>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
