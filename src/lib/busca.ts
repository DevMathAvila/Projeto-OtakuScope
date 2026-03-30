import { animeList } from "@/content/animes";
import type { SpoilerLevel } from "@/content/tipos";
import { filterSpoilers } from "@/lib/spoiler";

export type SearchResult =
  | {
      type: "anime";
      title: string;
      description: string;
      href: string;
    }
  | {
      type: "personagem";
      title: string;
      description: string;
      href: string;
    }
  | {
      type: "evento";
      title: string;
      description: string;
      href: string;
    };

export function searchAll(query: string, spoilerLevel: SpoilerLevel): SearchResult[] {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return [];
  }

  return animeList.flatMap((anime) => {
    const safeAnime = filterSpoilers(anime, spoilerLevel);
    const animeMatches = [
      safeAnime.meta.title,
      safeAnime.meta.subtitle,
      safeAnime.meta.tags.join(" ")
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalized)
      ? [
          {
            type: "anime" as const,
            title: safeAnime.meta.title,
            description: safeAnime.meta.highlight,
            href: `/animes/${safeAnime.meta.slug}`
          }
        ]
      : [];

    const characterMatches = safeAnime.characters
      .filter((character) =>
        [character.name, character.tagline, character.role].join(" ").toLowerCase().includes(normalized)
      )
      .map((character) => ({
        type: "personagem" as const,
        title: `${character.name} · ${safeAnime.meta.title}`,
        description: character.tagline,
        href: `/animes/${safeAnime.meta.slug}/personagens`
      }));

    const eventMatches = [...safeAnime.timeline, ...safeAnime.easterEggs]
      .filter((entry) =>
        [entry.title, "impact" in entry ? entry.description : entry.detail]
          .join(" ")
          .toLowerCase()
          .includes(normalized)
      )
      .map((entry) => ({
        type: "evento" as const,
        title: `${entry.title} · ${safeAnime.meta.title}`,
        description: "impact" in entry ? entry.impact : entry.whyFansCare,
        href: `/animes/${safeAnime.meta.slug}`
      }));

    return [...animeMatches, ...characterMatches, ...eventMatches];
  });
}
