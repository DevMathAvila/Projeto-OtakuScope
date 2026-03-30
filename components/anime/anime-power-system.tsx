import type { AnimeContent, Power } from "@/content/tipos";
import { EmptyState } from "@/components/ui/empty-state";
import { CharacterMentionText } from "@/components/personagem/character-mention-text";

function resolveOwners(power: Power, anime: AnimeContent) {
  return power.ownerSlugs
    .map((slug) => anime.characters.find((character) => character.slug === slug)?.name)
    .filter(Boolean) as string[];
}

export function AnimePowerSystem({ anime }: { anime: AnimeContent }) {
  if (anime.powers.length === 0) {
    return (
      <EmptyState
        title="Sistema de poder em preparo"
        description="Esse anime ja esta no mapa, mas a parte tecnica ainda vai ser destrinchada com calma."
      />
    );
  }

  return (
    <div className="space-y-4">
      {anime.powers.map((power) => {
        const owners = resolveOwners(power, anime);

        return (
          <article key={power.slug} className="panel p-6">
            <h3 className="text-3xl tracking-[0.05em] text-ink">{power.name}</h3>
            <p className="mt-3 text-sm leading-8 text-ink/72">
              <strong className="text-ink">O que isso significa:</strong>{" "}
              <CharacterMentionText characters={anime.characters} text={power.simpleMeaning} />
            </p>
            <p className="mt-3 text-sm leading-8 text-ink/66">
              <strong className="text-ember">Por que isso importa:</strong>{" "}
              <CharacterMentionText characters={anime.characters} text={power.whyItMatters} />
            </p>
            <p className="mt-3 text-sm leading-8 text-ink/58">
              <strong className="text-amber">Detalhe escondido:</strong>{" "}
              <CharacterMentionText characters={anime.characters} text={power.hiddenDetail} />
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {owners.length > 0 ? (
                owners.map((owner) => (
                  <span key={owner} className="stamp-cut border border-ember/18 bg-cream px-3 py-2 text-xs uppercase tracking-[0.18em] text-ember">
                    {owner}
                  </span>
                ))
              ) : (
                <span className="text-sm text-ink/52">Personagens que usam essa tecnica entram aqui assim que a curadoria fechar.</span>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
