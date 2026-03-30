import type { AnimeContent } from "@/content/tipos";
import { EpisodeCard } from "@/components/episodio/episode-card";
import { EmptyState } from "@/components/ui/empty-state";

export function AnimeEpisodesByArc({ anime }: { anime: AnimeContent }) {
  if (anime.episodes.length === 0) {
    return (
      <EmptyState
        title="Episodios em expansao"
        description="Esse anime ja entrou no radar, mas a leitura episodio por episodio ainda vai ser montada."
      />
    );
  }

  return (
    <div className="space-y-6">
      {anime.arcs.map((arc) => {
        const arcEpisodes = anime.episodes.filter((episode) => episode.arcSlug === arc.slug);

        if (arcEpisodes.length === 0) {
          return null;
        }

        return (
          <section key={arc.slug} className="space-y-4">
            <div className="panel flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="editorial-number text-xs uppercase text-ink/45">Arco {arc.order}</p>
                <h3 className="mt-2 text-3xl tracking-[0.05em] text-ink">{arc.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-7 text-ink/66">{arc.summary}</p>
              </div>
              <span className="stamp-cut border border-ember/18 bg-cream px-3 py-2 text-xs uppercase tracking-[0.18em] text-ember">
                {arcEpisodes.length} episodios no arco
              </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {arcEpisodes.map((episode) => (
                <EpisodeCard key={episode.slug} characters={anime.characters} episode={episode} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
