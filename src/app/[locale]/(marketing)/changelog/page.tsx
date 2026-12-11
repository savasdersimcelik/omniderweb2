import { getLocale } from "next-intl/server";
import { ChangelogComingSoon } from "@/components/changelog/ChangelogComingSoon";
import "@/components/changelog/changelog.css";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const locale = (await getLocale()) as Locale;

  return buildPageMetadata({
    pageKey: "changelog",
    pathname: "/changelog",
    locale,
  });
}

export default function ChangelogPage() {
  return (
    <div className="changelog-page">
      <ChangelogComingSoon />
    </div>
  );
}
