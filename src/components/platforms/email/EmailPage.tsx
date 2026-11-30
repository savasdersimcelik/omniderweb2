import "./email-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { DeliverabilityHealthSection } from "./DeliverabilityHealthSection";
import { DnsTrustSection } from "./DnsTrustSection";
import { EmailHero } from "./EmailHero";
import { EmailInboxSection } from "@/components/platforms/shared/email-inbox/EmailInboxSection";
import { EmailLifecycleSection } from "@/components/platforms/shared/email-lifecycle/EmailLifecycleSection";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { RestApiSection } from "@/components/platforms/shared/rest-api/RestApiSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { EmailFolderRoutingSection } from "@/components/platforms/shared/email-folder-routing/EmailFolderRoutingSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function EmailPage() {
  return (
    <div className="em-page-atmosphere em-page">
      <EmailHero />
      <EmailInboxSection namespace="PlatformEmail" />
      <ConnectSection />
      <DnsTrustSection />
      <DeliverabilityHealthSection />
      <ChatflowSection namespace="PlatformEmail" />
      <EmailFolderRoutingSection namespace="PlatformEmail" />
      <AiAutomationSection namespace="PlatformEmail" />
      <EmailLifecycleSection namespace="PlatformEmail" />
      <AnalyticsSection namespace="PlatformEmail" />
      <NotificationsSection namespace="PlatformEmail" />
      <RestApiSection namespace="PlatformEmail" />
      <TrySection namespace="PlatformEmail" />
    </div>
  );
}
