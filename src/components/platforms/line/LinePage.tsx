import "./line-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { InboxSection } from "@/components/platforms/shared/inbox/InboxSection";
import { InteractiveSection } from "./InteractiveSection";
import { LineHero } from "./LineHero";
import { LocationSection } from "./LocationSection";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function LinePage() {
  return (
    <div className="ln-page-atmosphere ln-page">
      <LineHero />
      <InboxSection namespace="PlatformLine" />
      <ConnectSection />
      <ChatflowSection namespace="PlatformLine" />
      <InteractiveSection />
      <AiAutomationSection namespace="PlatformLine" />
      <LocationSection />
      <AnalyticsSection namespace="PlatformLine" />
      <NotificationsSection namespace="PlatformLine" />
      <TrySection namespace="PlatformLine" />
    </div>
  );
}
