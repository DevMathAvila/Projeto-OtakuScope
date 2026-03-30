import type { AnimeContent, Character, SpoilerLevel, SpoilerText } from "@/content/tipos";

function withinSpoilerLevel<T extends { spoilerLevel: SpoilerLevel }>(
  items: T[],
  spoilerLevel: SpoilerLevel
) {
  return items.filter((item) => item.spoilerLevel <= spoilerLevel);
}

export function filterSpoilers(anime: AnimeContent, spoilerLevel: SpoilerLevel): AnimeContent {
  return {
    ...anime,
    arcs: withinSpoilerLevel(anime.arcs, spoilerLevel),
    episodes: withinSpoilerLevel(anime.episodes, spoilerLevel),
    characters: withinSpoilerLevel(anime.characters, spoilerLevel),
    relations: withinSpoilerLevel(anime.relations, spoilerLevel),
    powers: withinSpoilerLevel(anime.powers, spoilerLevel),
    timeline: withinSpoilerLevel(anime.timeline, spoilerLevel),
    easterEggs: withinSpoilerLevel(anime.easterEggs, spoilerLevel)
  };
}

export function filterStoryBySpoilerLevel(
  story: SpoilerText[],
  spoilerLevel: SpoilerLevel
) {
  return story.filter((entry) => entry.level <= spoilerLevel);
}

export function getCharacterStory(character: Character, spoilerLevel: SpoilerLevel) {
  return filterStoryBySpoilerLevel(character.story, spoilerLevel).map((entry) => entry.text);
}
