import "./sms-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { NotificationsSection } from "./NotificationsSection";
import { RestApiSection } from "./RestApiSection";
import { SmsHero } from "./SmsHero";

export async function SmsPage() {
  return (
    <div className="sms-page-atmosphere sms-page">
      <SmsHero />
      <AnalyticsSection namespace="PlatformSms" />
      <NotificationsSection />
      <RestApiSection />
    </div>
  );
}
