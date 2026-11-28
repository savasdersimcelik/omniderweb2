import "./outlook-colors.css";

import { NotificationsSection } from "./NotificationsSection";
import { OutlookHero } from "./OutlookHero";
import { RestApiSection } from "./RestApiSection";
import { TrySection } from "./TrySection";

export async function OutlookPage() {
  return (
    <div className="ol-page-atmosphere ol-page">
      <OutlookHero />
      <NotificationsSection />
      <RestApiSection />
      <TrySection />
    </div>
  );
}
