import "./email-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ConnectSection } from "./ConnectSection";
import { EmailHero } from "./EmailHero";
import { NotificationsSection } from "./NotificationsSection";
import { RestApiSection } from "./RestApiSection";
import { TrySection } from "./TrySection";

export async function EmailPage() {
  return (
    <div className="em-page-atmosphere em-page">
      <EmailHero />
      <ConnectSection />
      <AnalyticsSection namespace="PlatformEmail" />
      <NotificationsSection />
      <RestApiSection />
      <TrySection />
    </div>
  );
}
