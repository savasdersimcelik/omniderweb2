import "./instagram-colors.css";

import { AdReferralSection } from "./AdReferralSection";
import { AiAutomationSection } from "./AiAutomationSection";
import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { CommentsSection } from "./CommentsSection";
import { InboxSection } from "./InboxSection";
import { InstagramHero } from "./InstagramHero";
import { InteractiveSection } from "./InteractiveSection";
import { NotificationsSection } from "./NotificationsSection";
import { PublishSection } from "./PublishSection";
import { TrySection } from "./TrySection";

export async function InstagramPage() {
  return (
    <div className="ig-page-atmosphere ig-page">
      <InstagramHero />
      <InboxSection />
      <ChatflowSection namespace="PlatformInstagram" />
      <AdReferralSection />
      <CommentsSection />
      <InteractiveSection />
      <AiAutomationSection />
      <PublishSection />
      <AnalyticsSection namespace="PlatformInstagram" />
      <NotificationsSection />
      <TrySection />
    </div>
  );
}
