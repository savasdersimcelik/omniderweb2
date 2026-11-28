import "./messenger-colors.css";

import { AdReferralSection } from "./AdReferralSection";
import { AiAutomationSection } from "./AiAutomationSection";
import { AnalyticsSection } from "./AnalyticsSection";
import { ChatflowSection } from "./ChatflowSection";
import { CommentsSection } from "./CommentsSection";
import { InboxSection } from "./InboxSection";
import { InteractiveSection } from "./InteractiveSection";
import { MessengerHero } from "./MessengerHero";
import { NotificationsSection } from "./NotificationsSection";
import { PublishSection } from "./PublishSection";
import { TrySection } from "./TrySection";

export async function MessengerPage() {
  return (
    <div className="ms-page-atmosphere ms-page">
      <MessengerHero />
      <InboxSection />
      <ChatflowSection />
      <AdReferralSection />
      <CommentsSection />
      <InteractiveSection />
      <AiAutomationSection />
      <PublishSection />
      <AnalyticsSection />
      <NotificationsSection />
      <TrySection />
    </div>
  );
}
