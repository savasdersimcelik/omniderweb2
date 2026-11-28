import "./email-colors.css";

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
      <NotificationsSection />
      <RestApiSection />
      <TrySection />
    </div>
  );
}
