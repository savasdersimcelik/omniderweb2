import "./line-colors.css";

import { AiAutomationSection } from "./AiAutomationSection";
import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { InboxSection } from "./InboxSection";
import { InteractiveSection } from "./InteractiveSection";
import { LineHero } from "./LineHero";
import { LocationSection } from "./LocationSection";
import { NotificationsSection } from "./NotificationsSection";
import { TrySection } from "./TrySection";

export async function LinePage() {
  return (
    <div className="ln-page-atmosphere ln-page">
      <LineHero />
      <InboxSection />
      <ConnectSection />
      <ChatflowSection namespace="PlatformLine" />
      <InteractiveSection />
      <AiAutomationSection />
      <LocationSection />
      <AnalyticsSection namespace="PlatformLine" />
      <NotificationsSection />
      <TrySection />
    </div>
  );
}
