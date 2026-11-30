import "./whatsapp-business-colors.css";

import { CampaignsSection } from "./CampaignsSection";
import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { HealthSection } from "./HealthSection";
import { InteractiveSection } from "./InteractiveSection";
import { TemplatesSection } from "./TemplatesSection";
import { WhatsAppBusinessHero } from "./WhatsAppBusinessHero";
import { InboxSection } from "@/components/platforms/shared/inbox/InboxSection";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { RestApiSection } from "@/components/platforms/shared/rest-api/RestApiSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";
import { AdReferralSection } from "@/components/platforms/shared/ad-referral/AdReferralSection";

export async function WhatsAppBusinessPage() {
  return (
    <div className="wa-page-atmosphere wa-biz-page">
      <WhatsAppBusinessHero />
      <InboxSection namespace="PlatformWhatsAppBusiness" />
      <ConnectSection />
      <ChatflowSection namespace="PlatformWhatsAppBusiness" />
      <CampaignsSection />
      <AdReferralSection namespace="PlatformWhatsAppBusiness" />
      <HealthSection />
      <InteractiveSection />
      <AiAutomationSection namespace="PlatformWhatsAppBusiness" />
      <TemplatesSection />
      <AnalyticsSection namespace="PlatformWhatsAppBusiness" />
      <NotificationsSection namespace="PlatformWhatsAppBusiness" />
      <RestApiSection namespace="PlatformWhatsAppBusiness" />
      <TrySection namespace="PlatformWhatsAppBusiness" />
    </div>
  );
}
