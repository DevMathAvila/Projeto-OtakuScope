"use client";

import type { AnimeContent } from "@/content/tipos";
import { SpoilerLevelSwitch } from "@/components/layout/spoiler-level-switch";

function countLabel(value: number, singular: string, plural: string) {
  return `${value} ${value === 1 ? singular : plural}`;
}

export function AnimeStickySidebar({ anime }: { anime: AnimeContent }) {
  return (
    <aside className="space-y-4 xl:sticky xl:top-28">
      <section className="panel space-y-4 p-5">
        <p className="editorial-number text-xs uppercase text-ink/45">Spoiler Switch</p>
        <h3 className="text-3xl tracking-[0.05em] text-ink">Controle da leitura</h3>
        <p className="text-sm leading-7 text-ink/68">
          O nivel de spoiler vira o porteiro da pagina. Mudou aqui, o resto do mapa inteiro se ajusta junto.
        </p>
        <SpoilerLevelSwitch />
      </section>

      <section className="panel space-y-4 p-5">
        <p className="editorial-number text-xs uppercase text-ink/45">Radar da obra</p>
        <div className="space-y-3 text-sm leading-7 text-ink/72">
          <p>
            <strong className="text-ink">Status:</strong> {anime.meta.status === "em-lancamento" ? "Em lancamento" : anime.meta.status}
          </p>
          <p>
            <strong className="text-ink">Criador:</strong> {anime.meta.creator}
          </p>
          <p>
            <strong className="text-ink">Origem:</strong> {anime.meta.origin}
          </p>
        </div>
      </section>

      <section className="panel space-y-4 p-5">
        <p className="editorial-number text-xs uppercase text-ink/45">Resumo rapido</p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
          {[
            countLabel(anime.characters.length, "personagem", "personagens"),
            countLabel(anime.powers.length, "poder", "poderes"),
            countLabel(anime.timeline.length, "evento", "eventos"),
            countLabel(anime.episodes.length, "episodio", "episodios")
          ].map((item) => (
            <div key={item} className="stamp-cut border border-ember/18 bg-cream px-4 py-3 text-sm font-medium text-ink/75">
              {item}
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}
