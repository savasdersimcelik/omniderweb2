import "./gmail-colors.css";

import { GmailHero } from "./GmailHero";
import { NotificationsSection } from "./NotificationsSection";
import { RestApiSection } from "./RestApiSection";
import { TrySection } from "./TrySection";

export async function GmailPage() {
  return (
    <div className="gm-page-atmosphere gm-page">
      <GmailHero />
      <NotificationsSection />
      <RestApiSection />
      <TrySection />
    </div>
  );
}
