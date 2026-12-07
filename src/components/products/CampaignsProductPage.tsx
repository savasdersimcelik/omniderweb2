import { CampaignsAudienceSection } from "@/components/products/campaigns/CampaignsAudienceSection";
import { CampaignsGuardrailsSection } from "@/components/products/campaigns/CampaignsGuardrailsSection";
import { CampaignsHero } from "@/components/products/campaigns/CampaignsHero";
import { CampaignsRecurrenceSection } from "@/components/products/campaigns/CampaignsRecurrenceSection";
import { CampaignsRoutingSection } from "@/components/products/campaigns/CampaignsRoutingSection";
import { CampaignsRunAnalyticsSection } from "@/components/products/campaigns/CampaignsRunAnalyticsSection";
import { CampaignsTemplatesSection } from "@/components/products/campaigns/CampaignsTemplatesSection";
import { ProductAnalyticsSection } from "@/components/products/shared/analytics/ProductAnalyticsSection";
import { ProductLanguagesSection } from "@/components/products/shared/languages/ProductLanguagesSection";
import { ProductRestApiSection } from "@/components/products/shared/rest-api/ProductRestApiSection";

export function CampaignsProductPage() {
  return (
    <>
      <CampaignsHero />
      <CampaignsAudienceSection />
      <CampaignsTemplatesSection />
      <CampaignsRecurrenceSection />
      <CampaignsRoutingSection />
      <CampaignsGuardrailsSection />
      <CampaignsRunAnalyticsSection />
      <ProductLanguagesSection kind="campaigns" />
      <ProductAnalyticsSection kind="campaigns" />
      <ProductRestApiSection kind="campaigns" />
    </>
  );
}
