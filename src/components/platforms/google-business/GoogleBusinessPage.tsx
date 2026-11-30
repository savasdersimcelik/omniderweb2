import "./google-business-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { GoogleBusinessHero } from "./GoogleBusinessHero";
import { TrySection } from "./TrySection";

export async function GoogleBusinessPage() {
  return (
    <div className="gb-page-atmosphere gb-page">
      <GoogleBusinessHero />
      <AnalyticsSection namespace="PlatformGoogleBusiness" />
      <TrySection />
    </div>
  );
}
