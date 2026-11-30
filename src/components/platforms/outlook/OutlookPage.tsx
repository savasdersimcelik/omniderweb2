import "./outlook-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { OutlookHero } from "./OutlookHero";
import { NotificationsSection } from "@/components/platforms/shared/notifications/NotificationsSection";
import { RestApiSection } from "@/components/platforms/shared/rest-api/RestApiSection";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function OutlookPage() {
  return (
    <div className="ol-page-atmosphere ol-page">
      <OutlookHero />
      <AiAutomationSection namespace="PlatformOutlook" />
      <AnalyticsSection namespace="PlatformOutlook" />
      <NotificationsSection namespace="PlatformOutlook" />
      <RestApiSection namespace="PlatformOutlook" />
      <TrySection namespace="PlatformOutlook" />
    </div>
  );
}
