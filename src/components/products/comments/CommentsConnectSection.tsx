"use client";

import Image from "next/image";
import { CableIcon, ImagesIcon, RadioIcon, StarIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/reui/badge";
import { PlatformIcon } from "@/components/ui/PlatformIcon";

import "./comments-section.css";
import "./comments-connect.css";

const SOURCES = ["instagram", "facebook", "google-business"] as const;

export function CommentsConnectSection() {
  const t = useTranslations("CommentsProductPage.connect");
  return (
    <section
      id="comments-connect"
      className="cm-section cm-section--connect border-t border-line"
      aria-labelledby="comments-connect-title"
    >
      <Container className="section">
        <div className="cm-split">
          <header className="section-intro cm-copy">
            <p className="wa-section-label">
              <CableIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-connect-title" className="heading-section">
              {t("title")}
            </h2>
            <p className="text-body text-pretty">{t("subtitle")}</p>

            <ul className="cm-connect__points" aria-label={t("flowLabel")}>
              <li className="cm-connect__point">
                <span className="cm-connect__mark" aria-hidden="true">
                  <ImagesIcon />
                </span>
                <div className="min-w-0">
                  <strong>{t("sinks.posts.title")}</strong>
                  <p>{t("sinks.posts.body")}</p>
                </div>
              </li>
              <li className="cm-connect__point">
                <span className="cm-connect__mark" aria-hidden="true">
                  <StarIcon />
                </span>
                <div className="min-w-0">
                  <strong>{t("sinks.reviews.title")}</strong>
                  <p>{t("sinks.reviews.body")}</p>
                </div>
              </li>
              <li className="cm-connect__point">
                <span className="cm-connect__mark" aria-hidden="true">
                  <RadioIcon />
                </span>
                <div className="min-w-0">
                  <strong>{t("sinks.webhook.title")}</strong>
                  <p>{t("sinks.webhook.body")}</p>
                </div>
              </li>
            </ul>
          </header>

          <article className="cm-visual-frame" aria-label={t("flowLabel")}>
            <Image
              src="/images/products/comments/connect-hub.jpg"
              alt={t("flowLabel")}
              width={1200}
              height={900}
              className="w-full object-cover"
            />
            <div className="cm-visual-overlay">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex -space-x-1.5" aria-hidden="true">
                  {SOURCES.map((id) => (
                    <span
                      key={id}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface shadow-xs"
                    >
                      <PlatformIcon name={id} alt="" size={18} />
                    </span>
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {t("hub")}
                  </p>
                  <p className="truncate text-[11px] text-muted-foreground">
                    {t("hubHint")}
                  </p>
                </div>
              </div>
              <Badge variant="success-light" radius="full" size="sm">
                {t("oauth")}
              </Badge>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
