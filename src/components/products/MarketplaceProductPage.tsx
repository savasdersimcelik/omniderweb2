import { MarketplaceChatbotLookupSection } from "@/components/products/marketplace/MarketplaceChatbotLookupSection";
import { MarketplaceHero } from "@/components/products/marketplace/MarketplaceHero";
import { MarketplaceOrderNotifySection } from "@/components/products/marketplace/MarketplaceOrderNotifySection";
import { MarketplacePlatformsSection } from "@/components/products/marketplace/MarketplacePlatformsSection";
import { MarketplaceStockPricingSection } from "@/components/products/marketplace/MarketplaceStockPricingSection";
import { MarketplaceUnifiedOrdersSection } from "@/components/products/marketplace/MarketplaceUnifiedOrdersSection";
import { ProductAnalyticsSection } from "@/components/products/shared/analytics/ProductAnalyticsSection";
import { ProductLanguagesSection } from "@/components/products/shared/languages/ProductLanguagesSection";
import { ProductRestApiSection } from "@/components/products/shared/rest-api/ProductRestApiSection";

export function MarketplaceProductPage() {
  return (
    <>
      <MarketplaceHero />
      <MarketplacePlatformsSection />
      <MarketplaceStockPricingSection />
      <MarketplaceOrderNotifySection />
      <MarketplaceChatbotLookupSection />
      <MarketplaceUnifiedOrdersSection />
      <ProductAnalyticsSection kind="marketplace" />
      <ProductLanguagesSection kind="marketplace" />
      <ProductRestApiSection kind="marketplace" />
    </>
  );
}
