import type { AnimeContent } from "@/content/tipos";
import { CharacterMentionText } from "@/components/personagem/character-mention-text";

export function AnimeExplainerPanel({ anime }: { anime: AnimeContent }) {
  return (
    <section className="panel space-y-4 p-6 sm:p-8">
      <p className="editorial-number text-xs uppercase text-ink/45">🧠 O que isso significa</p>
      <h2 className="text-4xl tracking-[0.05em] text-ink">A premissa sem frescura</h2>
      <p className="max-w-4xl text-base leading-8 text-ink/74 sm:text-lg">
        <CharacterMentionText characters={anime.characters} text={anime.meta.highlight} />
      </p>
      <p className="max-w-4xl text-sm leading-8 text-ink/66 sm:text-base">
        <CharacterMentionText characters={anime.characters} text={anime.meta.synopsis} />
      </p>
    </section>
  );
}
