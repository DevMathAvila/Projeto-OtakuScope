"use client";

import { getCharacterStory } from "@/lib/spoiler";
import { usePersonagem } from "@/hooks/usePersonagem";
import { useSpoilerLevel } from "@/hooks/useSpoilerLevel";
import type { Character, Relation } from "@/content/tipos";
import { PersonagemCard } from "@/components/personagem/personagem-card";
import { PersonagemModal } from "@/components/personagem/personagem-modal";

export function PersonagemGrid({
  characters,
  relations,
  animeSlug
}: {
  characters: Character[];
  relations: Relation[];
  animeSlug?: string;
}) {
  const { spoilerLevel } = useSpoilerLevel();
  const { selectedCharacter, setSelectedSlug } = usePersonagem(characters);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {characters.map((character) => (
          <PersonagemCard
            key={character.slug}
            character={character}
            onSelect={setSelectedSlug}
            variant={animeSlug === "jujutsu-kaisen" ? "jujutsu" : "default"}
          />
        ))}
      </div>

      <PersonagemModal
        key={selectedCharacter?.slug ?? "closed"}
        allCharacters={characters}
        character={selectedCharacter}
        onClose={() => setSelectedSlug(null)}
        onSelectCharacter={setSelectedSlug}
        relations={relations.filter((relation) =>
          selectedCharacter ? selectedCharacter.relationSlugs.includes(relation.slug) : false
        )}
        story={selectedCharacter ? getCharacterStory(selectedCharacter, spoilerLevel) : []}
      />
    </>
  );
}
