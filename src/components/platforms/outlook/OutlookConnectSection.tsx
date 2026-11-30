import { OAuthEmailConnectSection } from "@/components/platforms/shared/email-connect/OAuthEmailConnectSection";

/**
 * Microsoft 365 and Outlook.com one-click OAuth onboarding section.
 */
export function OutlookConnectSection() {
  return (
    <OAuthEmailConnectSection
      namespace="PlatformOutlook"
      titleId="ol-connect-title"
      sectionClassName="ol-connect"
      iconSrc="/icons/platforms/outlook.png"
    />
  );
}
