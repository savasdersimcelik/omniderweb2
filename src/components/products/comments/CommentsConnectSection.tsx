"use client";

import { useRef } from "react";
import { CableIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { AnimatedBeam } from "@/components/ui/animated-beam";
import { BorderBeam } from "@/components/ui/border-beam";
import { PlatformIcon } from "@/components/ui/PlatformIcon";

import "./comments-section.css";
import "./comments-connect.css";

export function CommentsConnectSection() {
  const t = useTranslations("CommentsProductPage.connect");
  const containerRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const instagramRef = useRef<HTMLLIElement>(null);
  const facebookRef = useRef<HTMLLIElement>(null);
  const googleRef = useRef<HTMLLIElement>(null);
  const postsRef = useRef<HTMLLIElement>(null);
  const reviewsRef = useRef<HTMLLIElement>(null);
  const webhookRef = useRef<HTMLLIElement>(null);
  return (
    <section
      id="comments-connect"
      className="cm-section border-t border-line"
      aria-labelledby="comments-connect-title"
    >
      <Container className="section">
        <header className="cm-section__header">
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

        <div
          ref={containerRef}
          className="cm-board cm-connect__flow"
          aria-label={t("flowLabel")}
        >
          <ul className="cm-connect__col">
            <li ref={instagramRef} className="cm-connect__card">
              <PlatformIcon name="instagram" alt="" size={28} frameClassName="h-10 w-10" />
              <span className="cm-connect__copy">
                <strong>{t("sources.instagram.title")}</strong>
                <span>{t("sources.instagram.body")}</span>
                <span className="cm-badge is-auto">{t("oauth")}</span>
              </span>
            </li>
            <li ref={facebookRef} className="cm-connect__card">
              <PlatformIcon name="facebook" alt="" size={28} frameClassName="h-10 w-10" />
              <span className="cm-connect__copy">
                <strong>{t("sources.facebook.title")}</strong>
                <span>{t("sources.facebook.body")}</span>
                <span className="cm-badge is-auto">{t("oauth")}</span>
              </span>
            </li>
            <li ref={googleRef} className="cm-connect__card">
              <PlatformIcon name="google-business" alt="" size={28} frameClassName="h-10 w-10" />
              <span className="cm-connect__copy">
                <strong>{t("sources.google.title")}</strong>
                <span>{t("sources.google.body")}</span>
                <span className="cm-badge is-auto">{t("oauth")}</span>
              </span>
            </li>
          </ul>

          <div ref={hubRef} className="cm-connect__hub">
            <BorderBeam size={72} duration={8} colorFrom="#6366f1" colorTo="#4f46e5" />
            <strong>{t("hub")}</strong>
            <p>{t("hubHint")}</p>
          </div>

          <ul className="cm-connect__col">
            <li ref={postsRef} className="cm-connect__card">
              <span className="cm-connect__copy">
                <strong>{t("sinks.posts.title")}</strong>
                <span>{t("sinks.posts.body")}</span>
              </span>
            </li>
            <li ref={reviewsRef} className="cm-connect__card">
              <span className="cm-connect__copy">
                <strong>{t("sinks.reviews.title")}</strong>
                <span>{t("sinks.reviews.body")}</span>
              </span>
            </li>
            <li ref={webhookRef} className="cm-connect__card">
              <span className="cm-connect__copy">
                <strong>{t("sinks.webhook.title")}</strong>
                <span>{t("sinks.webhook.body")}</span>
              </span>
            </li>
          </ul>

          <AnimatedBeam className="max-lg:hidden" containerRef={containerRef} fromRef={instagramRef} toRef={hubRef} curvature={-28} duration={4.5} pathColor="#6366f1" pathOpacity={0.25} gradientStartColor="#6366f1" gradientStopColor="#4f46e5" />
          <AnimatedBeam className="max-lg:hidden" containerRef={containerRef} fromRef={facebookRef} toRef={hubRef} curvature={0} duration={4.5} delay={0.35} pathColor="#6366f1" pathOpacity={0.25} gradientStartColor="#6366f1" gradientStopColor="#4f46e5" />
          <AnimatedBeam className="max-lg:hidden" containerRef={containerRef} fromRef={googleRef} toRef={hubRef} curvature={28} duration={4.5} delay={0.7} pathColor="#6366f1" pathOpacity={0.25} gradientStartColor="#6366f1" gradientStopColor="#4f46e5" />
          <AnimatedBeam className="max-lg:hidden" containerRef={containerRef} fromRef={hubRef} toRef={postsRef} curvature={-28} reverse duration={4.5} delay={0.6} pathColor="#6366f1" pathOpacity={0.25} gradientStartColor="#4f46e5" gradientStopColor="#6366f1" />
          <AnimatedBeam className="max-lg:hidden" containerRef={containerRef} fromRef={hubRef} toRef={reviewsRef} curvature={0} reverse duration={4.5} delay={0.95} pathColor="#6366f1" pathOpacity={0.25} gradientStartColor="#4f46e5" gradientStopColor="#6366f1" />
          <AnimatedBeam className="max-lg:hidden" containerRef={containerRef} fromRef={hubRef} toRef={webhookRef} curvature={28} reverse duration={4.5} delay={1.3} pathColor="#6366f1" pathOpacity={0.25} gradientStartColor="#4f46e5" gradientStopColor="#6366f1" />
        </div>
      </Container>
    </section>
  );
}
