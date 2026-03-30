import { animeCollection, animeList } from "@/content/animes";
import type { AnimeContent, AnimeMeta, SpoilerLevel } from "@/content/tipos";
import { filterSpoilers } from "@/lib/spoiler";

export function getAnimeSlugs() {
  return animeList.map((anime) => anime.meta.slug);
}

export function getAnimeList(): AnimeMeta[] {
  return animeList.map((anime) => anime.meta);
}

export function getAnimeBySlug(slug: string): AnimeContent | null {
  return animeCollection[slug] ?? null;
}

export function getAnimeWithSpoilers(slug: string, spoilerLevel: SpoilerLevel) {
  const anime = getAnimeBySlug(slug);

  if (!anime) {
    return null;
  }

  return filterSpoilers(anime, spoilerLevel);
}
