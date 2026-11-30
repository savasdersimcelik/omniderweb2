import "./google-business-colors.css";

import { AnalyticsSection } from "@/components/platforms/shared/analytics/AnalyticsSection";
import { ChatflowSection } from "@/components/platforms/shared/chatflow/ChatflowSection";
import { GoogleBusinessHero } from "./GoogleBusinessHero";
import { AiAutomationSection } from "@/components/platforms/shared/ai-automation/AiAutomationSection";
import { TrySection } from "@/components/platforms/shared/try/TrySection";

export async function GoogleBusinessPage() {
  return (
    <div className="gb-page-atmosphere gb-page">
      <GoogleBusinessHero />
      <ChatflowSection namespace="PlatformGoogleBusiness" />
      <AiAutomationSection namespace="PlatformGoogleBusiness" />
      <AnalyticsSection namespace="PlatformGoogleBusiness" />
      <TrySection namespace="PlatformGoogleBusiness" />
    </div>
  );
}
