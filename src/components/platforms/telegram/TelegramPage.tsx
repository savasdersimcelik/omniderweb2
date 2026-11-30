import "./telegram-colors.css";

import { AiAutomationSection } from "./AiAutomationSection";
import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { InboxSection } from "./InboxSection";
import { InteractiveSection } from "./InteractiveSection";
import { ModesSection } from "./ModesSection";
import { NotificationsSection } from "./NotificationsSection";
import { TelegramHero } from "./TelegramHero";
import { TrySection } from "./TrySection";

export async function TelegramPage() {
  return (
    <div className="tg-page-atmosphere tg-page">
      <TelegramHero />
      <InboxSection />
      <ConnectSection />
      <ChatflowSection namespace="PlatformTelegram" />
      <ModesSection />
      <InteractiveSection />
      <AiAutomationSection />
      <AnalyticsSection namespace="PlatformTelegram" />
      <NotificationsSection />
      <TrySection />
    </div>
  );
}
