import { OAuthEmailConnectSection } from "@/components/platforms/shared/email-connect/OAuthEmailConnectSection";

/**
 * Gmail and Google Workspace one-click OAuth onboarding section.
 */
export function GmailConnectSection() {
  return (
    <OAuthEmailConnectSection
      namespace="PlatformGmail"
      titleId="gm-connect-title"
      sectionClassName="gm-connect"
      iconSrc="/icons/platforms/gmail.png"
    />
  );
}
