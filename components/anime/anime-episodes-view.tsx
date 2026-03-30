"use client";

import { useMemo } from "react";
import type { AnimeContent } from "@/content/tipos";
import { AnimeSectionNav } from "@/components/anime/anime-section-nav";
import { EpisodeCard } from "@/components/episodio/episode-card";
import { SectionTitle } from "@/components/ui/section-title";
import { useSpoilerLevel } from "@/hooks/useSpoilerLevel";
import { filterSpoilers } from "@/lib/spoiler";

export function AnimeEpisodesView({ anime }: { anime: AnimeContent }) {
  const { spoilerLevel } = useSpoilerLevel();
  const safeAnime = useMemo(() => filterSpoilers(anime, spoilerLevel), [anime, spoilerLevel]);

  return (
    <div className="space-y-8">
      <AnimeSectionNav
        currentHref={`/animes/${safeAnime.meta.slug}/episodios`}
        items={[
          { href: `/animes/${safeAnime.meta.slug}`, label: "Historia completa" },
          { href: `/animes/${safeAnime.meta.slug}/episodios`, label: "Ultimo episodio" },
          { href: `/animes/${safeAnime.meta.slug}/personagens`, label: "Personagens" }
        ]}
      />

      <SectionTitle
        eyebrow="Episodios"
        title={`Leitura semanal de ${safeAnime.meta.title}`}
        description="Resumo, analise e impacto futuro para cada episodio liberado dentro do seu nivel de spoiler."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {safeAnime.episodes.map((episode) => (
          <EpisodeCard key={episode.slug} characters={safeAnime.characters} episode={episode} />
        ))}
      </div>
    </div>
  );
}
