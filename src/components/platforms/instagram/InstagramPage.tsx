import "./instagram-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { InboxSection } from "@/components/platforms/shared/inbox/InboxSection";
import { InstagramHero } from "./InstagramHero";
import { InteractiveSection } from "./InteractiveSection";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";
import { AdReferralSection } from "@/components/platforms/shared/ad-referral/AdReferralSection";
import { CommentsSection } from "@/components/platforms/shared/comments/CommentsSection";
import { PublishSection } from "@/components/platforms/shared/publish/PublishSection";

export async function InstagramPage() {
  return (
    <div className="ig-page-atmosphere ig-page">
      <InstagramHero />
      <InboxSection namespace="PlatformInstagram" />
      <ChatflowSection namespace="PlatformInstagram" />
      <AdReferralSection namespace="PlatformInstagram" />
      <CommentsSection namespace="PlatformInstagram" />
      <InteractiveSection />
      <AiAutomationSection namespace="PlatformInstagram" />
      <PublishSection namespace="PlatformInstagram" />
      <AnalyticsSection namespace="PlatformInstagram" />
      <NotificationsSection namespace="PlatformInstagram" />
      <TrySection namespace="PlatformInstagram" />
    </div>
  );
}
