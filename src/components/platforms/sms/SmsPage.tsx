import "./sms-colors.css";

import { NotificationsSection } from "./NotificationsSection";
import { RestApiSection } from "./RestApiSection";
import { SmsHero } from "./SmsHero";

export async function SmsPage() {
  return (
    <div className="sms-page-atmosphere sms-page">
      <SmsHero />
      <NotificationsSection />
      <RestApiSection />
    </div>
  );
}
