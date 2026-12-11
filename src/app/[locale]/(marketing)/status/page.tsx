import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { StatusPageView } from "@/components/resources/status/StatusPageView";
import { StatusPageSkeleton } from "@/components/resources/status/StatusPageSkeleton";
import "@/components/resources/status/status.css";
import type { Locale } from "@/i18n/routing";
import { getStatusPageView } from "@/lib/status/uptime-kuma";
import { buildPageMetadata } from "@/lib/seo/metadata";

/** Live Uptime Kuma fetch — not an instant/static route. */
export const instant = false;

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "status",
    pathname: "/status",
    locale,
  });
}

async function StatusPageBody() {
  let data = null;
  let error = false;

  try {
    data = await getStatusPageView();
  } catch {
    error = true;
  }

  return <StatusPageView data={data} error={error} />;
}

export default function StatusPage() {
  return (
    <div className="status-page">
      <Suspense fallback={<StatusPageSkeleton />}>
        <StatusPageBody />
      </Suspense>
    </div>
  );
}
