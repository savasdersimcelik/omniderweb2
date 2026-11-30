import "./gmail-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { EmailInboxSection } from "@/components/platforms/shared/email-inbox/EmailInboxSection";
import { EmailLifecycleSection } from "@/components/platforms/shared/email-lifecycle/EmailLifecycleSection";
import { EmailTwoWaySyncSection } from "@/components/platforms/shared/email-sync/EmailTwoWaySyncSection";
import { GmailConnectSection } from "./GmailConnectSection";
import { GmailHero } from "./GmailHero";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { RestApiSection } from "@/components/platforms/shared/rest-api/RestApiSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { EmailFolderRoutingSection } from "@/components/platforms/shared/email-folder-routing/EmailFolderRoutingSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function GmailPage() {
  return (
    <div className="gm-page-atmosphere gm-page">
      <GmailHero />
      <EmailInboxSection namespace="PlatformGmail" />
      <GmailConnectSection />
      <EmailTwoWaySyncSection namespace="PlatformGmail" />
      <ChatflowSection namespace="PlatformGmail" />
      <EmailFolderRoutingSection namespace="PlatformGmail" />
      <AiAutomationSection namespace="PlatformGmail" />
      <EmailLifecycleSection namespace="PlatformGmail" />
      <AnalyticsSection namespace="PlatformGmail" />
      <NotificationsSection namespace="PlatformGmail" />
      <RestApiSection namespace="PlatformGmail" />
      <TrySection namespace="PlatformGmail" />
    </div>
  );
}
