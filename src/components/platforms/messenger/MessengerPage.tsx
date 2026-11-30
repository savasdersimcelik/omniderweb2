import "./messenger-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { InboxSection } from "@/components/platforms/shared/inbox/InboxSection";
import { InteractiveSection } from "./InteractiveSection";
import { MessengerHero } from "./MessengerHero";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";
import { AdReferralSection } from "@/components/platforms/shared/ad-referral/AdReferralSection";
import { CommentsSection } from "@/components/platforms/shared/comments/CommentsSection";
import { PublishSection } from "@/components/platforms/shared/publish/PublishSection";

export async function MessengerPage() {
  return (
    <div className="ms-page-atmosphere ms-page">
      <MessengerHero />
      <InboxSection namespace="PlatformMessenger" />
      <ChatflowSection namespace="PlatformMessenger" />
      <AdReferralSection namespace="PlatformMessenger" />
      <CommentsSection namespace="PlatformMessenger" />
      <InteractiveSection />
      <AiAutomationSection namespace="PlatformMessenger" />
      <PublishSection namespace="PlatformMessenger" />
      <AnalyticsSection namespace="PlatformMessenger" />
      <NotificationsSection namespace="PlatformMessenger" />
      <TrySection namespace="PlatformMessenger" />
    </div>
  );
}
