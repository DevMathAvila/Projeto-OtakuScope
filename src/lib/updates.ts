import { animeCollection } from "@/content/animes";
import { blackmatPicks } from "@/content/blackmat-picks";
import { weeklyUpdates } from "@/content/weekly-updates";
import type { WeeklyUpdate } from "@/content/tipos";

export function getBlackmatPicks() {
  return blackmatPicks.map((pick) => ({
    ...pick,
    animeTitle: animeCollection[pick.animeSlug]?.meta.title ?? pick.title
  }));
}

export function getWeeklyUpdates() {
  return [...weeklyUpdates].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getFeaturedWeeklyUpdates(limit = 3) {
  const ordered = getWeeklyUpdates();
  const featured = ordered.filter((update) => update.isFeatured);
  return (featured.length > 0 ? featured : ordered).slice(0, limit);
}

export function filterUpdates({
  animeSlug,
  query
}: {
  animeSlug?: string;
  query?: string;
}) {
  const normalizedQuery = query?.trim().toLowerCase() ?? "";

  return getWeeklyUpdates().filter((update) => {
    const byAnime = animeSlug && animeSlug !== "todos" ? update.animeSlug === animeSlug : true;

    const byQuery = normalizedQuery
      ? [update.title, update.summary, update.content, update.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery)
      : true;

    return byAnime && byQuery;
  });
}

export function getUpdateBySlug(slug: string): WeeklyUpdate | null {
  return weeklyUpdates.find((update) => update.slug === slug) ?? null;
}

export function formatUpdateDateTime(value: string) {
  const date = new Date(value);

  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}
