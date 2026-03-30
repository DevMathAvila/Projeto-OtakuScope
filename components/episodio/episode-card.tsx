import type { Character, Episode } from "@/content/tipos";
import { CharacterMentionText } from "@/components/personagem/character-mention-text";

export function EpisodeCard({
  episode,
  characters
}: {
  episode: Episode;
  characters: Character[];
}) {
  return (
    <article className="panel flex h-full flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-4">
        <span className="editorial-number text-xs uppercase text-ink/45">Episodio {episode.number}</span>
        <span className="stamp-cut border border-ember/20 bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-ember">
          Spoiler {episode.spoilerLevel}
        </span>
      </div>
      <div className="space-y-3">
        <h3 className="text-3xl tracking-[0.05em] text-ink">{episode.title}</h3>
        <p className="text-sm leading-7 text-ink/72">
          <CharacterMentionText characters={characters} text={episode.summary} />
        </p>
      </div>
      <div className="space-y-3 text-sm leading-7 text-ink/66">
        <p>
          <strong className="text-ink">Analise:</strong> <CharacterMentionText characters={characters} text={episode.analysis} />
        </p>
        <p>
          <strong className="text-ember">Impacto futuro:</strong>{" "}
          <CharacterMentionText characters={characters} text={episode.futureImpact} />
        </p>
      </div>
    </article>
  );
}
