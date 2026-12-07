import { BookOpenIcon, MessageCircleIcon, SparklesIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import { ModelCarousel, type ModelCard } from "./ModelCarousel";
import "./ai-automation-theme.css";

const MODELS = ["assist", "standard", "flow", "advanced", "expert", "ultra"] as const;

export type AiAutomationNamespace =
  | "PlatformWhatsAppBusiness"
  | "PlatformWhatsAppPersonal"
  | "PlatformInstagram"
  | "PlatformMessenger"
  | "PlatformLine"
  | "PlatformTelegram"
  | "PlatformWebchat"
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook"
  | "PlatformSms"
  | "PlatformGoogleBusiness";

const TITLE_IDS: Record<AiAutomationNamespace, string> = {
  PlatformWhatsAppBusiness: "wa-ai-title",
  PlatformWhatsAppPersonal: "wap-ai-title",
  PlatformInstagram: "ig-ai-title",
  PlatformMessenger: "ms-ai-title",
  PlatformLine: "ln-ai-title",
  PlatformTelegram: "tg-ai-title",
  PlatformWebchat: "wc-ai-title",
  PlatformEmail: "em-ai-title",
  PlatformGmail: "gm-ai-title",
  PlatformOutlook: "ol-ai-title",
  PlatformSms: "sms-ai-title",
  PlatformGoogleBusiness: "gb-ai-title",
};

type AiAutomationSectionProps = {
  namespace: AiAutomationNamespace;
};

export async function AiAutomationSection({
  namespace,
}: AiAutomationSectionProps) {
  const [platform, t] = await Promise.all([
    getTranslations(`${namespace}.aiAutomation`),
    getTranslations("PlatformAiShowcase"),
  ]);

  return (
    <section id="ai" className="wa-ai border-y border-line" aria-labelledby={TITLE_IDS[namespace]}>
      <Container className="section">
        <header className="section-intro automation-intro">
          <div>
            <p className="wa-section-label">
              <SparklesIcon aria-hidden="true" />
              {platform("badge")}
            </p>
            <h2 id={TITLE_IDS[namespace]} className="heading-section mt-3 text-balance">{t("title")}</h2>
          </div>
          <p className="text-body text-pretty">{t("intro")}</p>
        </header>

        <figure className="automation-story">
          <figcaption className="automation-caption">{t("example")}</figcaption>
          <div className="automation-dialogue">
            <div className="automation-question">
              <span className="automation-speaker"><MessageCircleIcon />{t("customer")}</span>
              <blockquote>{t("question")}</blockquote>
            </div>
            <div className="automation-response">
              <div className="automation-note">
                <BookOpenIcon aria-hidden="true" />
                <div><strong>{t("brief")}</strong><p>{t("context")}</p></div>
              </div>
              <span className="automation-speaker"><SparklesIcon />{t("answer")}</span>
              <blockquote>{t("reply")}</blockquote>
            </div>
          </div>
        </figure>

        <ModelCarousel
          guide={t("guide")}
          previousLabel={t("previous")}
          nextLabel={t("next")}
          models={MODELS.map((model) => ({
            id: model,
            name: platform(`models.${model}.short`),
            tag: platform(`models.${model}.tag`),
            quote: t(`models.${model}`),
            body: platform(`models.${model}.description`),
          }) satisfies ModelCard)}
        />
      </Container>
    </section>
  );
}
