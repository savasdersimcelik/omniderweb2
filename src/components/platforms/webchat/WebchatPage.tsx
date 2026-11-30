import "./webchat-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { InboxSection } from "@/components/platforms/shared/inbox/InboxSection";
import { InteractiveSection } from "./InteractiveSection";
import { InstallSection } from "./InstallSection";
import { WidgetDemoSection } from "./WidgetDemoSection";
import { WebchatHero } from "./WebchatHero";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { AdReferralSection } from "@/components/platforms/shared/ad-referral/AdReferralSection";

export async function WebchatPage() {
  return (
    <div className="wc-page-atmosphere wc-page">
      <WebchatHero />
      <InboxSection namespace="PlatformWebchat" />
      <WidgetDemoSection />
      <AdReferralSection namespace="PlatformWebchat" />
      <InstallSection />
      <ChatflowSection namespace="PlatformWebchat" />
      <InteractiveSection />
      <AiAutomationSection namespace="PlatformWebchat" />
      <AnalyticsSection namespace="PlatformWebchat" />
      <NotificationsSection namespace="PlatformWebchat" />
    </div>
  );
}
