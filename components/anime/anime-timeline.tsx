import type { AnimeContent, TimelineEvent } from "@/content/tipos";
import { EmptyState } from "@/components/ui/empty-state";
import { CharacterMentionText } from "@/components/personagem/character-mention-text";

function resolveEpisodes(event: TimelineEvent, anime: AnimeContent) {
  return (event.relatedEpisodeSlugs ?? [])
    .map((slug) => anime.episodes.find((episode) => episode.slug === slug))
    .filter((episode): episode is AnimeContent["episodes"][number] => Boolean(episode));
}

export function AnimeTimeline({ anime }: { anime: AnimeContent }) {
  if (anime.timeline.length === 0) {
    return (
      <EmptyState
        title="Timeline em preparo"
        description="Quando a cronologia desse universo estiver montada, ela aparece aqui em ordem mastigada."
      />
    );
  }

  return (
    <div className="space-y-4">
      {anime.timeline.map((event) => {
        const linkedEpisodes = resolveEpisodes(event, anime);

        return (
          <article key={event.slug} className="panel relative p-6">
            <div className="absolute bottom-0 left-6 top-0 w-px bg-ember/16" />
            <div className="relative pl-8">
              <span className="absolute left-[-2px] top-1 h-4 w-4 rounded-full border-4 border-white bg-ember" />
              <p className="editorial-number text-xs uppercase text-ink/45">Evento {event.order}</p>
              <h3 className="mt-3 text-3xl tracking-[0.05em] text-ink">{event.title}</h3>
              <p className="mt-3 text-sm leading-8 text-ink/72">
                <CharacterMentionText characters={anime.characters} text={event.description} />
              </p>
              <p className="mt-3 text-sm leading-8 text-ember">
                <CharacterMentionText characters={anime.characters} text={event.impact} />
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {linkedEpisodes.length > 0 ? (
                  linkedEpisodes.map((episode) => (
                    <span
                      key={episode.slug}
                      className="stamp-cut border border-ember/18 bg-cream px-3 py-2 text-xs uppercase tracking-[0.18em] text-ink/72"
                    >
                      Ep. {episode.number} · {episode.title}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-ink/52">Os episodios ligados a este evento entram aqui quando a curadoria fechar.</span>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
