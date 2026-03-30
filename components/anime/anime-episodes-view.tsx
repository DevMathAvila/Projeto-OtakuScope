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
  const orderedEpisodes = useMemo(
    () => [...safeAnime.episodes].sort((left, right) => right.number - left.number),
    [safeAnime.episodes]
  );
  const recentEpisodes = orderedEpisodes.slice(0, 3);
  const olderEpisodes = orderedEpisodes.slice(3);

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
        description="Aqui o foco nao e lista seca. Esta aba prioriza os 3 episodios mais recentes com leitura mais completa: quem caiu, quem escapou, o que mudou no mapa e por que isso importa daqui para frente."
      />

      <div className="space-y-4">
        <p className="editorial-number text-xs uppercase text-ink/45">Ultimos 3 episodios no radar</p>
        <div className="grid gap-4 lg:grid-cols-2">
          {recentEpisodes.map((episode) => (
            <EpisodeCard key={episode.slug} characters={safeAnime.characters} episode={episode} />
          ))}
        </div>
      </div>

      {olderEpisodes.length > 0 ? (
        <div className="space-y-4">
          <p className="editorial-number text-xs uppercase text-ink/45">Episodios anteriores</p>
          <div className="grid gap-4 lg:grid-cols-2">
            {olderEpisodes.map((episode) => (
              <EpisodeCard key={episode.slug} characters={safeAnime.characters} episode={episode} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
