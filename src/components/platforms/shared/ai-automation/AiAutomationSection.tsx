import { SparklesIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
import {
  CueFlexGrowBenefitsReveal,
  type FlexGrowBenefitItem,
} from "@/components/ui/cue-flex-grow-benefits-reveal";
import type { AiModelPreviewId } from "@/components/ui/ai-model-preview-widgets";
import "./ai-automation-theme.css";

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

/** Four showcase models — fits 2×2 / flex-grow rows without crowding. */
const MODEL_IDS: AiModelPreviewId[] = [
  "assist",
  "standard",
  "flow",
  "advanced",
];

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
  const t = await getTranslations(`${namespace}.aiAutomation`);
  const titleId = TITLE_IDS[namespace];

  const items: FlexGrowBenefitItem[] = MODEL_IDS.map((id, index) => ({
    num: `${String(index + 1).padStart(2, "0")}.`,
    title: t(`models.${id}.short`),
    desc: t(`models.${id}.description`),
    preview: id,
  }));

  return (
    <section
      id="ai"
      className="wa-ai border-y border-line"
      aria-labelledby={titleId}
    >
      <Container className="section">
        <header className="wa-ai__header">
          <div>
            <p className="wa-section-label">
              <SparklesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id={titleId} className="heading-section mt-3 text-balance">
              {t.rich("title", {
                highlight: (chunks) => (
                  <span className="wa-ai__title-glow">{chunks}</span>
                ),
              })}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <CueFlexGrowBenefitsReveal
          hideHeader
          items={items}
          cardsLabel={t("catalogTitle")}
          className="wa-ai__reveal"
        />
      </Container>
    </section>
  );
}
