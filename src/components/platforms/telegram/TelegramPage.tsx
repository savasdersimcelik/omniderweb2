import "./telegram-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { ConnectSection } from "./ConnectSection";
import { InboxSection } from "@/components/platforms/shared/inbox/InboxSection";
import { InteractiveSection } from "./InteractiveSection";
import { ModesSection } from "./ModesSection";
import { TelegramHero } from "./TelegramHero";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function TelegramPage() {
  return (
    <div className="tg-page-atmosphere tg-page">
      <TelegramHero />
      <InboxSection namespace="PlatformTelegram" />
      <ConnectSection />
      <ChatflowSection namespace="PlatformTelegram" />
      <ModesSection />
      <InteractiveSection />
      <AiAutomationSection namespace="PlatformTelegram" />
      <AnalyticsSection namespace="PlatformTelegram" />
      <NotificationsSection namespace="PlatformTelegram" />
      <TrySection namespace="PlatformTelegram" />
    </div>
  );
}
