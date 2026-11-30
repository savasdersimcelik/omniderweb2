import "./gmail-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { GmailHero } from "./GmailHero";
import { NotificationsSection } from "./NotificationsSection";
import { RestApiSection } from "./RestApiSection";
import { TrySection } from "./TrySection";

export async function GmailPage() {
  return (
    <div className="gm-page-atmosphere gm-page">
      <GmailHero />
      <AnalyticsSection namespace="PlatformGmail" />
      <NotificationsSection />
      <RestApiSection />
      <TrySection />
    </div>
  );
}
