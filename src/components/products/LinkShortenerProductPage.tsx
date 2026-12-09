import { LinkShortenerAutoChannelSection } from "@/components/products/link-shortener/LinkShortenerAutoChannelSection";
import { LinkShortenerCampaignFeedbackSection } from "@/components/products/link-shortener/LinkShortenerCampaignFeedbackSection";
import { LinkShortenerContactAttributionSection } from "@/components/products/link-shortener/LinkShortenerContactAttributionSection";
import { LinkShortenerEmailOpenPixelSection } from "@/components/products/link-shortener/LinkShortenerEmailOpenPixelSection";
import { LinkShortenerHero } from "@/components/products/link-shortener/LinkShortenerHero";
import { LinkShortenerSsoPortalSection } from "@/components/products/link-shortener/LinkShortenerSsoPortalSection";
import { ProductAnalyticsSection } from "@/components/products/shared/analytics/ProductAnalyticsSection";
import { ProductLanguagesSection } from "@/components/products/shared/languages/ProductLanguagesSection";
import { ProductRestApiSection } from "@/components/products/shared/rest-api/ProductRestApiSection";

export function LinkShortenerProductPage() {
  return (
    <>
      <LinkShortenerHero />
      <LinkShortenerAutoChannelSection />
      <LinkShortenerContactAttributionSection />
      <LinkShortenerEmailOpenPixelSection />
      <LinkShortenerCampaignFeedbackSection />
      <LinkShortenerSsoPortalSection />
      <ProductAnalyticsSection kind="link-shortener" />
      <ProductLanguagesSection kind="link-shortener" />
      <ProductRestApiSection kind="link-shortener" />
    </>
  );
}
