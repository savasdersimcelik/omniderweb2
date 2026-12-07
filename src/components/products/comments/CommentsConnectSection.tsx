"use client";

import { CableIcon, ImagesIcon, RadioIcon, StarIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { BorderBeam } from "@/components/ui/border-beam";
import { PlatformIcon } from "@/components/ui/PlatformIcon";

import "./comments-section.css";
import "./comments-connect.css";

export function CommentsConnectSection() {
  const t = useTranslations("CommentsProductPage.connect");
  return (
    <section
      id="comments-connect"
      className="cm-section border-t border-line"
      aria-labelledby="comments-connect-title"
    >
      <Container className="section">
        <header className="section-intro cm-section__header">
          <div>
            <p className="wa-section-label">
              <CableIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id="comments-connect-title" className="heading-section mt-3">
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="cm-board cm-connect__flow" aria-label={t("flowLabel")}>
          <ul className="cm-connect__col">
            <li className="cm-connect__card">
              <PlatformIcon name="instagram" alt="" size={28} frameClassName="h-10 w-10" />
              <span className="cm-connect__copy">
                <span className="cm-connect__title-row">
                  <strong>{t("sources.instagram.title")}</strong>
                  <span className="cm-badge is-auto">{t("oauth")}</span>
                </span>
                <span className="cm-connect__desc">{t("sources.instagram.body")}</span>
              </span>
              <span className="cm-connect__port" aria-hidden="true" />
            </li>
            <li className="cm-connect__card">
              <PlatformIcon name="facebook" alt="" size={28} frameClassName="h-10 w-10" />
              <span className="cm-connect__copy">
                <span className="cm-connect__title-row">
                  <strong>{t("sources.facebook.title")}</strong>
                  <span className="cm-badge is-auto">{t("oauth")}</span>
                </span>
                <span className="cm-connect__desc">{t("sources.facebook.body")}</span>
              </span>
              <span className="cm-connect__port" aria-hidden="true" />
            </li>
            <li className="cm-connect__card">
              <PlatformIcon name="google-business" alt="" size={28} frameClassName="h-10 w-10" />
              <span className="cm-connect__copy">
                <span className="cm-connect__title-row">
                  <strong>{t("sources.google.title")}</strong>
                  <span className="cm-badge is-auto">{t("oauth")}</span>
                </span>
                <span className="cm-connect__desc">{t("sources.google.body")}</span>
              </span>
              <span className="cm-connect__port" aria-hidden="true" />
            </li>
          </ul>

          <div className="cm-connect__hub">
            <BorderBeam size={80} duration={8} colorFrom="#6366f1" colorTo="#4f46e5" />
            <CableIcon aria-hidden="true" />
            <strong>{t("hub")}</strong>
            <p>{t("hubHint")}</p>
          </div>

          <ul className="cm-connect__col">
            <li className="cm-connect__card">
              <span className="cm-connect__port" aria-hidden="true" />
              <span className="cm-connect__mark" aria-hidden="true">
                <ImagesIcon />
              </span>
              <span className="cm-connect__copy">
                <strong>{t("sinks.posts.title")}</strong>
                <span className="cm-connect__desc">{t("sinks.posts.body")}</span>
              </span>
            </li>
            <li className="cm-connect__card">
              <span className="cm-connect__port" aria-hidden="true" />
              <span className="cm-connect__mark" aria-hidden="true">
                <StarIcon />
              </span>
              <span className="cm-connect__copy">
                <strong>{t("sinks.reviews.title")}</strong>
                <span className="cm-connect__desc">{t("sinks.reviews.body")}</span>
              </span>
            </li>
            <li className="cm-connect__card">
              <span className="cm-connect__port" aria-hidden="true" />
              <span className="cm-connect__mark" aria-hidden="true">
                <RadioIcon />
              </span>
              <span className="cm-connect__copy">
                <strong>{t("sinks.webhook.title")}</strong>
                <span className="cm-connect__desc">{t("sinks.webhook.body")}</span>
              </span>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
