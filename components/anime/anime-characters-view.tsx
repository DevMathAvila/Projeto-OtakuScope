"use client";

import { useMemo } from "react";
import type { AnimeContent } from "@/content/tipos";
import { AnimeSectionNav } from "@/components/anime/anime-section-nav";
import { PersonagemGrafo } from "@/components/personagem/personagem-grafo";
import { PersonagemGrid } from "@/components/personagem/personagem-grid";
import { SectionTitle } from "@/components/ui/section-title";
import { useSpoilerLevel } from "@/hooks/useSpoilerLevel";
import { filterSpoilers } from "@/lib/spoiler";

export function AnimeCharactersView({ anime }: { anime: AnimeContent }) {
  const { spoilerLevel } = useSpoilerLevel();
  const safeAnime = useMemo(() => filterSpoilers(anime, spoilerLevel), [anime, spoilerLevel]);

  return (
    <div className="space-y-8">
      <AnimeSectionNav
        currentHref={`/animes/${safeAnime.meta.slug}/personagens`}
        items={[
          { href: `/animes/${safeAnime.meta.slug}`, label: "Historia completa" },
          { href: `/animes/${safeAnime.meta.slug}/episodios`, label: "Ultimo episodio" },
          { href: `/animes/${safeAnime.meta.slug}/personagens`, label: "Personagens" }
        ]}
      />

      <SectionTitle
        eyebrow="Elenco"
        title={`Personagens de ${safeAnime.meta.title}`}
        description="Agora a tela funciona como um foco de personagem: voce escolhe no radar lateral, abre a ficha grande e depois enxerga as conexoes no grafo com mais respiro."
      />

      <PersonagemGrid characters={safeAnime.characters} relations={safeAnime.relations} />
      <PersonagemGrafo characters={safeAnime.characters} relations={safeAnime.relations} />
    </div>
  );
}
