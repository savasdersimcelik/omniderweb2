import "./google-business-colors.css";

import { GoogleBusinessHero } from "./GoogleBusinessHero";
import { TrySection } from "./TrySection";

export async function GoogleBusinessPage() {
  return (
    <div className="gb-page-atmosphere gb-page">
      <GoogleBusinessHero />
      <TrySection />
    </div>
  );
}
