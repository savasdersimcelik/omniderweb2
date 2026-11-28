import "./email-colors.css";

import { ConnectSection } from "./ConnectSection";
import { EmailHero } from "./EmailHero";

export async function EmailPage() {
  return (
    <div className="em-page-atmosphere em-page">
      <EmailHero />
      <ConnectSection />
    </div>
  );
}
