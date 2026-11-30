import "./whatsapp-business-colors.css";

import { AdReferralSection } from "./AdReferralSection";
import { AiAutomationSection } from "./AiAutomationSection";
import { CampaignsSection } from "./CampaignsSection";
import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { HealthSection } from "./HealthSection";
import { InteractiveSection } from "./InteractiveSection";
import { NotificationsSection } from "./NotificationsSection";
import { RestApiSection } from "./RestApiSection";
import { TemplatesSection } from "./TemplatesSection";
import { TrySection } from "./TrySection";
import { WhatsAppBusinessHero } from "./WhatsAppBusinessHero";
import { WhatsAppInboxSection } from "./WhatsAppInboxSection";

export async function WhatsAppBusinessPage() {
  return (
    <div className="wa-page-atmosphere wa-biz-page">
      <WhatsAppBusinessHero />
      <WhatsAppInboxSection namespace="PlatformWhatsAppBusiness" />
      <ConnectSection />
      <ChatflowSection namespace="PlatformWhatsAppBusiness" />
      <CampaignsSection />
      <AdReferralSection />
      <HealthSection />
      <InteractiveSection />
      <AiAutomationSection />
      <TemplatesSection />
      <AnalyticsSection namespace="PlatformWhatsAppBusiness" />
      <NotificationsSection />
      <RestApiSection />
      <TrySection />
    </div>
  );
}
