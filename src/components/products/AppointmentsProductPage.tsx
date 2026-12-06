import { AppointmentsAiBookingSection } from "@/components/products/appointments/AppointmentsAiBookingSection";
import { AppointmentsCalendarOpsSection } from "@/components/products/appointments/AppointmentsCalendarOpsSection";
import { AppointmentsCalendarSyncSection } from "@/components/products/appointments/AppointmentsCalendarSyncSection";
import { AppointmentsConflictGuardSection } from "@/components/products/appointments/AppointmentsConflictGuardSection";
import { AppointmentsFlowSection } from "@/components/products/appointments/AppointmentsFlowSection";
import { AppointmentsHero } from "@/components/products/appointments/AppointmentsHero";
import { AppointmentsSlotEngineSection } from "@/components/products/appointments/AppointmentsSlotEngineSection";
import { ProductAnalyticsSection } from "@/components/products/shared/analytics/ProductAnalyticsSection";
import { ProductLanguagesSection } from "@/components/products/shared/languages/ProductLanguagesSection";
import { ProductRestApiSection } from "@/components/products/shared/rest-api/ProductRestApiSection";

export function AppointmentsProductPage() {
  return (
    <>
      <AppointmentsHero />
      <AppointmentsAiBookingSection />
      <AppointmentsFlowSection />
      <AppointmentsSlotEngineSection />
      <AppointmentsConflictGuardSection />
      <AppointmentsCalendarOpsSection />
      <AppointmentsCalendarSyncSection />
      <ProductLanguagesSection kind="appointments" />
      <ProductAnalyticsSection kind="appointments" />
      <ProductRestApiSection kind="appointments" />
    </>
  );
}
