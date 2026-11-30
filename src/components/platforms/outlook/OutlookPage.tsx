import "./outlook-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { NotificationsSection } from "./NotificationsSection";
import { OutlookHero } from "./OutlookHero";
import { RestApiSection } from "./RestApiSection";
import { TrySection } from "./TrySection";

export async function OutlookPage() {
  return (
    <div className="ol-page-atmosphere ol-page">
      <OutlookHero />
      <AnalyticsSection namespace="PlatformOutlook" />
      <NotificationsSection />
      <RestApiSection />
      <TrySection />
    </div>
  );
}
