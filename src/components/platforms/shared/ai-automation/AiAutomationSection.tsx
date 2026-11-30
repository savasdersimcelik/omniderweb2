import {
  CalendarDaysIcon,
  GitBranchIcon,
  LanguagesIcon,
  LifeBuoyIcon,
  MessageSquareIcon,
  SparklesIcon,
  ZapIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";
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

const MODELS = [
  { id: "assist", icon: LifeBuoyIcon },
  { id: "standard", icon: MessageSquareIcon },
  { id: "flow", icon: ZapIcon },
  { id: "advanced", icon: GitBranchIcon },
  { id: "expert", icon: CalendarDaysIcon },
  { id: "ultra", icon: SparklesIcon },
] as const;

const TITLE_IDS: Record<AiAutomationNamespace, { titleId: string; catalogId: string }> = {
  PlatformWhatsAppBusiness: {
    titleId: "wa-ai-title",
    catalogId: "wa-ai-catalog-title",
  },
  PlatformWhatsAppPersonal: {
    titleId: "wap-ai-title",
    catalogId: "wap-ai-catalog-title",
  },
  PlatformInstagram: {
    titleId: "ig-ai-title",
    catalogId: "ig-ai-catalog-title",
  },
  PlatformMessenger: {
    titleId: "ms-ai-title",
    catalogId: "ms-ai-catalog-title",
  },
  PlatformLine: {
    titleId: "ln-ai-title",
    catalogId: "ln-ai-catalog-title",
  },
  PlatformTelegram: {
    titleId: "tg-ai-title",
    catalogId: "tg-ai-catalog-title",
  },
  PlatformWebchat: {
    titleId: "wc-ai-title",
    catalogId: "wc-ai-catalog-title",
  },
  PlatformEmail: {
    titleId: "em-ai-title",
    catalogId: "em-ai-catalog-title",
  },
  PlatformGmail: {
    titleId: "gm-ai-title",
    catalogId: "gm-ai-catalog-title",
  },
  PlatformOutlook: {
    titleId: "ol-ai-title",
    catalogId: "ol-ai-catalog-title",
  },
  PlatformSms: {
    titleId: "sms-ai-title",
    catalogId: "sms-ai-catalog-title",
  },
  PlatformGoogleBusiness: {
    titleId: "gb-ai-title",
    catalogId: "gb-ai-catalog-title",
  },
};

type AiAutomationSectionProps = {
  namespace: AiAutomationNamespace;
};

export async function AiAutomationSection({
  namespace,
}: AiAutomationSectionProps) {
  const t = await getTranslations(`${namespace}.aiAutomation`);
  const ids = TITLE_IDS[namespace];

  return (
    <section
      id="ai"
      className="wa-ai border-y border-line"
      aria-labelledby={ids.titleId}
    >
      <Container className="section">
        <header className="wa-ai__header">
          <div>
            <p className="wa-section-label">
              <SparklesIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2 id={ids.titleId} className="heading-section mt-3 text-balance">
              {t.rich("title", {
                highlight: (chunks) => <span>{chunks}</span>,
              })}
            </h2>
          </div>
          <div>
            <p className="text-body text-pretty">{t("subtitle")}</p>
          </div>
        </header>

        <div className="wa-ai__catalog">
          <div className="wa-ai__catalog-header">
            <h3 id={ids.catalogId}>{t("catalogTitle")}</h3>
            <p>
              <LanguagesIcon size={17} aria-hidden="true" />
              {t("langDetect")}
            </p>
          </div>

          <ul className="wa-ai__models" aria-labelledby={ids.catalogId}>
            {MODELS.map(({ id, icon: Icon }) => (
              <li className="wa-ai__model" data-model={id} key={id}>
                <div className="wa-ai__model-header">
                  <div>
                    <h4>{t(`models.${id}.short`)}</h4>
                    <p className="wa-ai__model-tag">{t(`models.${id}.tag`)}</p>
                  </div>
                  <span className="wa-ai__model-icon" aria-hidden="true">
                    <Icon />
                  </span>
                </div>
                <p className="wa-ai__model-description">
                  {t(`models.${id}.description`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
