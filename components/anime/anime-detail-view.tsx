"use client";

import { useMemo } from "react";
import type { AnimeContent } from "@/content/tipos";
import { AnimeEpisodesByArc } from "@/components/anime/anime-episodes-by-arc";
import { AnimeExplainerPanel } from "@/components/anime/anime-explainer-panel";
import { AnimeHeroPanel } from "@/components/anime/anime-hero-panel";
import { AnimeSectionNav } from "@/components/anime/anime-section-nav";
import { AnimeStickySidebar } from "@/components/anime/anime-sticky-sidebar";
import { AnimePowerSystem } from "@/components/anime/anime-power-system";
import { AnimeTimeline } from "@/components/anime/anime-timeline";
import { CharacterMentionText } from "@/components/personagem/character-mention-text";
import { PersonagemGrafo } from "@/components/personagem/personagem-grafo";
import { PersonagemGrid } from "@/components/personagem/personagem-grid";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { useSpoilerLevel } from "@/hooks/useSpoilerLevel";
import { filterSpoilers } from "@/lib/spoiler";

export function AnimeDetailView({ anime }: { anime: AnimeContent }) {
  const { spoilerLevel } = useSpoilerLevel();
  const safeAnime = useMemo(() => filterSpoilers(anime, spoilerLevel), [anime, spoilerLevel]);

  return (
    <div className="space-y-10">
      <AnimeHeroPanel anime={safeAnime} />
      <AnimeSectionNav
        currentHref={`/animes/${safeAnime.meta.slug}`}
        items={[
          { href: `/animes/${safeAnime.meta.slug}`, label: "Historia completa" },
          { href: `/animes/${safeAnime.meta.slug}/episodios`, label: "Ultimo episodio" },
          { href: `/animes/${safeAnime.meta.slug}/personagens`, label: "Personagens" },
          { href: `/busca?query=${encodeURIComponent(safeAnime.meta.title)}`, label: "Busca ligada" }
        ]}
      />
      <AnimeExplainerPanel anime={safeAnime} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-8">
        <div className="space-y-10">
          <section className="space-y-6">
            <SectionTitle
              eyebrow="Arcos"
              title="A anatomia da historia"
              description="Arcos, viradas e peso narrativo. A ideia aqui e fazer voce bater o olho e entender onde a obra muda de marcha."
            />
            {safeAnime.arcs.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2">
                {safeAnime.arcs.map((arc) => (
                  <article key={arc.slug} className="panel p-6">
                    <p className="editorial-number text-xs uppercase text-ink/45">Arco {arc.order}</p>
                    <h3 className="mt-3 text-3xl tracking-[0.05em] text-ink">{arc.title}</h3>
                    <p className="mt-3 text-sm leading-8 text-ink/72">
                      <strong className="text-ink">O que isso significa:</strong>{" "}
                      <CharacterMentionText characters={safeAnime.characters} text={arc.summary} />
                    </p>
                    <p className="mt-3 text-sm leading-8 text-ink/66">
                      <strong className="text-ember">Por que isso importa:</strong>{" "}
                      <CharacterMentionText characters={safeAnime.characters} text={arc.whyItMatters} />
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <EmptyState
                title="Arcos em expansao"
                description="Esse anime entrou no radar, mas a divisao completa por arco ainda esta sendo montada."
              />
            )}
          </section>

          <section className="space-y-6">
            <SectionTitle
              eyebrow="Personagens"
              title="O ecossistema de personagens"
              description="Nao e so lista de nome bonito. Aqui voce entende quem puxa a trama, quem quebra tudo e como as relacoes mudam o jogo."
            />
            {safeAnime.characters.length > 0 ? (
              <PersonagemGrid
                animeSlug={safeAnime.meta.slug}
                characters={safeAnime.characters}
                relations={safeAnime.relations}
              />
            ) : (
              <EmptyState
                title="Personagens em preparo"
                description="Assim que esse universo ganhar curadoria completa, os cards e as relacoes entram aqui."
              />
            )}
          </section>

          <section className="space-y-6">
            <SectionTitle
              eyebrow="Relacoes"
              title="Quem conversa com quem"
              description="As conexoes aparecem com mais espaco agora: bolhas menores, nomes abaixo e linhas mais legiveis para voce entender o tabuleiro sem virar bagunca."
            />
            {safeAnime.characters.length > 0 && safeAnime.relations.length > 0 ? (
              <PersonagemGrafo characters={safeAnime.characters} relations={safeAnime.relations} />
            ) : (
              <EmptyState
                title="Grafo em preparo"
                description="As conexoes desse elenco entram aqui conforme a curadoria fecha as relacoes principais."
              />
            )}
          </section>

          <section className="space-y-6">
            <SectionTitle
              eyebrow="Poderes"
              title="O guia tecnico do universo"
              description="Aqui voce separa regra de efeito especial. Cada poder vem traduzido e ligado aos personagens que realmente usam aquilo."
            />
            <AnimePowerSystem anime={safeAnime} />
          </section>

          <section className="space-y-6">
            <SectionTitle
              eyebrow="Timeline"
              title="A linha do tempo sem perda de contexto"
              description="Cada evento conversa com os episodios e mostra onde a historia realmente vira a chave."
            />
            <AnimeTimeline anime={safeAnime} />
          </section>

          <section className="space-y-6">
            <SectionTitle
              eyebrow="Episodios"
              title="Episodios agrupados por arco"
              description="Nada fica solto. Os episodios entram no arco certo para voce entender ritmo, progresso e o peso de cada fase."
            />
            <AnimeEpisodesByArc anime={safeAnime} />
          </section>
        </div>

        <AnimeStickySidebar anime={safeAnime} />
      </div>

      <section className="space-y-6">
        <SectionTitle
          eyebrow="Easter eggs"
          title="Pequenos detalhes que crescem quando voce rele"
          description="Foreshadowing, escolhas de enquadramento e pistas emocionais. O tipo de coisa que deixa o anime melhor depois."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {safeAnime.easterEggs.map((egg) => (
            <article key={egg.slug} className="panel p-6">
              <h3 className="text-2xl tracking-[0.05em] text-ink">{egg.title}</h3>
              <p className="mt-3 text-sm leading-8 text-ink/72">
                <strong className="text-ink">Detalhe escondido:</strong>{" "}
                <CharacterMentionText characters={safeAnime.characters} text={egg.detail} />
              </p>
              <p className="mt-3 text-sm leading-8 text-ember">
                <CharacterMentionText characters={safeAnime.characters} text={egg.whyFansCare} />
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
