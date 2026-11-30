import "./outlook-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { EmailInboxSection } from "@/components/platforms/shared/email-inbox/EmailInboxSection";
import { EmailLifecycleSection } from "@/components/platforms/shared/email-lifecycle/EmailLifecycleSection";
import { EmailTwoWaySyncSection } from "@/components/platforms/shared/email-sync/EmailTwoWaySyncSection";
import { OutlookConnectSection } from "./OutlookConnectSection";
import { OutlookHero } from "./OutlookHero";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { RestApiSection } from "@/components/platforms/shared/rest-api/RestApiSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { EmailFolderRoutingSection } from "@/components/platforms/shared/email-folder-routing/EmailFolderRoutingSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function OutlookPage() {
  return (
    <div className="ol-page-atmosphere ol-page">
      <OutlookHero />
      <EmailInboxSection namespace="PlatformOutlook" />
      <OutlookConnectSection />
      <EmailTwoWaySyncSection namespace="PlatformOutlook" />
      <ChatflowSection namespace="PlatformOutlook" />
      <EmailFolderRoutingSection namespace="PlatformOutlook" />
      <AiAutomationSection namespace="PlatformOutlook" />
      <EmailLifecycleSection namespace="PlatformOutlook" />
      <AnalyticsSection namespace="PlatformOutlook" />
      <NotificationsSection namespace="PlatformOutlook" />
      <RestApiSection namespace="PlatformOutlook" />
      <TrySection namespace="PlatformOutlook" />
    </div>
  );
}
