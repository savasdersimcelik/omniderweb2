import { AiCallsBookingFaqSection } from "@/components/products/ai-calls/AiCallsBookingFaqSection";
import { AiCallsHero } from "@/components/products/ai-calls/AiCallsHero";
import { AiCallsInboxSection } from "@/components/products/ai-calls/AiCallsInboxSection";
import { AiCallsKeypadTransferSection } from "@/components/products/ai-calls/AiCallsKeypadTransferSection";
import { AiCallsQuotaHealthSection } from "@/components/products/ai-calls/AiCallsQuotaHealthSection";
import { AiCallsToolsWebhookSection } from "@/components/products/ai-calls/AiCallsToolsWebhookSection";
import { AiCallsTranscriptPlayerSection } from "@/components/products/ai-calls/AiCallsTranscriptPlayerSection";
import { AiCallsVoicePersonaSection } from "@/components/products/ai-calls/AiCallsVoicePersonaSection";
import { ProductAnalyticsSection } from "@/components/products/shared/analytics/ProductAnalyticsSection";
import { ProductLanguagesSection } from "@/components/products/shared/languages/ProductLanguagesSection";
import { ProductRestApiSection } from "@/components/products/shared/rest-api/ProductRestApiSection";

export function AiCallsProductPage() {
  return (
    <>
      <AiCallsHero />
      <AiCallsInboxSection />
      <AiCallsVoicePersonaSection />
      <AiCallsBookingFaqSection />
      <AiCallsKeypadTransferSection />
      <AiCallsToolsWebhookSection />
      <AiCallsTranscriptPlayerSection />
      <AiCallsQuotaHealthSection />
      <ProductAnalyticsSection kind="ai-calls" />
      <ProductLanguagesSection kind="ai-calls" />
      <ProductRestApiSection kind="ai-calls" />
    </>
  );
}
