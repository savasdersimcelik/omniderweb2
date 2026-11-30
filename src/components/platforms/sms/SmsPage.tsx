import "./sms-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { InboxSection } from "@/components/platforms/shared/inbox/InboxSection";
import { SmsCapabilitiesSection } from "./SmsCapabilitiesSection";
import { SmsConnectSection } from "./SmsConnectSection";
import { SmsHero } from "./SmsHero";
import { SmsProvidersSection } from "./SmsProvidersSection";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { RestApiSection } from "@/components/platforms/shared/rest-api/RestApiSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";

export async function SmsPage() {
  return (
    <div className="sms-page-atmosphere sms-page">
      <SmsHero />
      <InboxSection namespace="PlatformSms" />
      <SmsProvidersSection />
      <SmsConnectSection />
      <SmsCapabilitiesSection />
      <ChatflowSection namespace="PlatformSms" />
      <AiAutomationSection namespace="PlatformSms" />
      <AnalyticsSection namespace="PlatformSms" />
      <NotificationsSection namespace="PlatformSms" />
      <RestApiSection namespace="PlatformSms" />
    </div>
  );
}
