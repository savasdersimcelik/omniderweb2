import "./whatsapp-personal-colors.css";
import "./whatsapp-personal-ai-chatflow.css";

import { CatalogSection } from "./CatalogSection";
import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { RichMessagesSection } from "./RichMessagesSection";
import { WhatsAppInboxSection } from "../whatsapp-business/WhatsAppInboxSection";
import { WhatsAppPersonalHero } from "./WhatsAppPersonalHero";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { RestApiSection } from "@/components/platforms/shared/rest-api/RestApiSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function WhatsAppPersonalPage() {
  return (
    <div className="wa-page-atmosphere wa-personal-page">
      <WhatsAppPersonalHero />
      <WhatsAppInboxSection
        namespace="PlatformWhatsAppPersonal"
        platformIcon="/icons/platforms/whatsapp-personal.png"
      />
      <ConnectSection />
      <ChatflowSection namespace="PlatformWhatsAppPersonal" />
      <RichMessagesSection />
      <AiAutomationSection namespace="PlatformWhatsAppPersonal" />
      <CatalogSection />
      <AnalyticsSection namespace="PlatformWhatsAppPersonal" />
      <NotificationsSection namespace="PlatformWhatsAppPersonal" />
      <RestApiSection namespace="PlatformWhatsAppPersonal" />
      <TrySection namespace="PlatformWhatsAppPersonal" />
    </div>
  );
}
