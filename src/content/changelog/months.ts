import { PUBLISHED_CHANGELOG } from "./entries";
import type { ChangelogMonth } from "./types";

export function listChangelogMonths(): ChangelogMonth[] {
  return [...PUBLISHED_CHANGELOG].sort((a, b) => b.id.localeCompare(a.id));
}

export function getChangelogMonth(id: string): ChangelogMonth | null {
  return PUBLISHED_CHANGELOG.find((month) => month.id === id) ?? null;
}

export function listPublishedChangelogMonthIds(): string[] {
  return listChangelogMonths()
    .filter((month) => month.status === "published")
    .map((month) => month.id);
}
