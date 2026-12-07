"use client";

import { useRef, useSyncExternalStore } from "react";
import { MousePointerClickIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { PlatformIcon } from "@/components/ui/PlatformIcon";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { AnimatedList } from "@/components/ui/animated-list";
import "./messaging-ads.css";

const FEED_KEYS = ["wa", "ig", "ms", "wc"] as const;
const CHANNEL_IDS = [
  "whatsapp-business",
  "instagram",
  "messenger",
  "webchat",
] as const;

type FeedItem = {
  key: string;
  platform: string;
  platformId: string;
  name: string;
  preview: string;
  campaign: string;
  adId: string;
  time: string;
};

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

export function MessagingAdsSection() {
  const t = useTranslations("MessagingProductPage.ads");
  const reduced = usePrefersReducedMotion();

  const feed: FeedItem[] = FEED_KEYS.map((key) => ({
    key,
    platform: t(`feed.${key}.platform`),
    platformId: t(`feed.${key}.platformId`),
    name: t(`feed.${key}.name`),
    preview: t(`feed.${key}.preview`),
    campaign: t(`feed.${key}.campaign`),
    adId: t(`feed.${key}.adId`),
    time: t(`feed.${key}.time`),
  }));

  return (
    <section
      id="ads"
      className="messaging-ads border-t border-line"
      aria-labelledby="messaging-ads-title"
    >
      <Container className="section">
        <header className="section-intro messaging-ads__header">
          <div>
            <p className="wa-section-label">
              <MousePointerClickIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="messaging-ads-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="messaging-ads__bento">
          <article
            className="messaging-ads__tile messaging-ads__tile--feed"
            aria-label={t("tiles.feedTitle")}
          >
            <div className="messaging-ads__tile-head">
              <p className="messaging-ads__tile-title">
                {t("tiles.feedTitle")}
              </p>
              <p className="messaging-ads__tile-desc">{t("tiles.feedDesc")}</p>
            </div>

            <div className="messaging-ads__feed" aria-live="polite">
              {reduced ? (
                <div className="messaging-ads__feed-stack">
                  {[...feed].reverse().map((item) => (
                    <FeedCard
                      key={item.key}
                      item={item}
                      badge={t("visual.referralBadge")}
                    />
                  ))}
                </div>
              ) : (
                <AnimatedList
                  delay={1600}
                  loop
                  className="messaging-ads__feed-stack"
                >
                  {feed.map((item) => (
                    <FeedCard
                      key={item.key}
                      item={item}
                      badge={t("visual.referralBadge")}
                    />
                  ))}
                </AnimatedList>
              )}
            </div>
          </article>

          <article
            className="messaging-ads__tile messaging-ads__tile--beam"
            aria-label={t("tiles.beamTitle")}
          >
            <div className="messaging-ads__tile-head">
              <p className="messaging-ads__tile-title">{t("tiles.beamTitle")}</p>
              <p className="messaging-ads__tile-desc">{t("tiles.beamDesc")}</p>
            </div>
            <AdsBeamDiagram
              hubLabel={t("visual.hub")}
              aiLabel={t("visual.aiNode")}
              reduced={reduced}
            />
          </article>

          <article
            className="messaging-ads__tile messaging-ads__tile--referral"
            aria-label={t("tiles.referralTitle")}
          >
            <div className="messaging-ads__tile-head">
              <p className="messaging-ads__tile-title">
                {t("tiles.referralTitle")}
              </p>
              <p className="messaging-ads__tile-desc">
                {t("tiles.referralDesc")}
              </p>
            </div>
            <div className="messaging-ads__referral">
              <span className="messaging-ads__chip">
                {t("visual.referralBadge")}
              </span>
              <p className="messaging-ads__campaign">{t("visual.campaign")}</p>
              <p className="messaging-ads__source">{t("visual.source")}</p>
              <p className="messaging-ads__ad-id">
                ad_id: {t("visual.adId")}
              </p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}

function FeedCard({
  item,
  badge,
}: {
  item: FeedItem;
  badge: string;
}) {
  return (
    <div className="messaging-ads__feed-card">
      <PlatformIcon
        name={item.platformId}
        size={18}
        frameClassName="h-8 w-8"
      />
      <div className="min-w-0 flex-1">
        <div className="messaging-ads__feed-top">
          <span className="messaging-ads__feed-name">{item.name}</span>
          <span className="messaging-ads__feed-time">{item.time}</span>
        </div>
        <p className="messaging-ads__feed-preview">{item.preview}</p>
        <div className="messaging-ads__feed-meta">
          <span className="messaging-ads__chip">{badge}</span>
          <span className="messaging-ads__feed-campaign">
            {item.campaign} · {item.adId}
          </span>
        </div>
      </div>
    </div>
  );
}

function AdsBeamDiagram({
  hubLabel,
  aiLabel,
  reduced,
}: {
  hubLabel: string;
  aiLabel: string;
  reduced: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const waRef = useRef<HTMLDivElement>(null);
  const igRef = useRef<HTMLDivElement>(null);
  const msRef = useRef<HTMLDivElement>(null);
  const wcRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<HTMLDivElement>(null);

  const channelNodes = [
    { id: CHANNEL_IDS[0], ref: waRef },
    { id: CHANNEL_IDS[1], ref: igRef },
    { id: CHANNEL_IDS[2], ref: msRef },
    { id: CHANNEL_IDS[3], ref: wcRef },
  ] as const;

  return (
    <div ref={containerRef} className="messaging-ads__beam">
      <div className="messaging-ads__beam-sources">
        {channelNodes.map(({ id, ref }) => (
          <div key={id} ref={ref} className="messaging-ads__beam-node">
            <PlatformIcon name={id} size={18} frameClassName="h-7 w-7" />
          </div>
        ))}
      </div>

      <div ref={hubRef} className="messaging-ads__beam-hub">
        <span>{hubLabel}</span>
      </div>

      <div
        ref={aiRef}
        className="messaging-ads__beam-node messaging-ads__beam-node--ai"
      >
        <span>{aiLabel}</span>
      </div>

      {!reduced ? (
        <>
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={waRef}
            toRef={hubRef}
            curvature={48}
            delay={0.15}
            duration={4}
            pathColor="color-mix(in srgb, var(--ma-primary) 25%, #cbd5e1)"
            gradientStartColor="var(--ma-primary)"
            gradientStopColor="var(--ma-deep)"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={igRef}
            toRef={hubRef}
            curvature={16}
            delay={0.35}
            duration={4}
            pathColor="color-mix(in srgb, var(--ma-primary) 25%, #cbd5e1)"
            gradientStartColor="var(--ma-primary)"
            gradientStopColor="var(--ma-deep)"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={msRef}
            toRef={hubRef}
            curvature={-16}
            delay={0.55}
            duration={4}
            pathColor="color-mix(in srgb, var(--ma-primary) 25%, #cbd5e1)"
            gradientStartColor="var(--ma-primary)"
            gradientStopColor="var(--ma-deep)"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={wcRef}
            toRef={hubRef}
            curvature={-48}
            delay={0.75}
            duration={4}
            pathColor="color-mix(in srgb, var(--ma-primary) 25%, #cbd5e1)"
            gradientStartColor="var(--ma-primary)"
            gradientStopColor="var(--ma-deep)"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={hubRef}
            toRef={aiRef}
            delay={1.1}
            duration={3.6}
            pathColor="color-mix(in srgb, var(--ma-primary) 25%, #cbd5e1)"
            gradientStartColor="var(--ma-deep)"
            gradientStopColor="var(--ma-primary)"
          />
        </>
      ) : null}
    </div>
  );
}
