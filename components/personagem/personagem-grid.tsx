"use client";

import Image from "next/image";
import { useState } from "react";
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
  const [isCharacterMenuOpen, setIsCharacterMenuOpen] = useState(false);
  const isJujutsu = animeSlug === "jujutsu-kaisen";

  const handleSelectCharacter = (slug: string) => {
    setSelectedSlug(slug);
    setIsCharacterMenuOpen(false);
  };

  return (
    <>
      {isJujutsu ? (
        <div className="space-y-3 md:hidden">
          <button
            aria-expanded={isCharacterMenuOpen}
            className="panel flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
            onClick={() => setIsCharacterMenuOpen((current) => !current)}
            type="button"
          >
            <div className="space-y-1">
              <p className="editorial-number text-[10px] uppercase text-ink/42">Ecossistema mobile</p>
              <p className="text-base tracking-[0.04em] text-ink">Abrir menu de personagens</p>
            </div>
            <span className="text-lg text-ember">{isCharacterMenuOpen ? "−" : "+"}</span>
          </button>

          {isCharacterMenuOpen ? (
            <div className="panel space-y-2 p-2">
              {characters.map((character) => (
                <button
                  key={character.slug}
                  className="flex w-full items-center justify-between gap-3 rounded-[20px] border border-ember/12 bg-white px-3 py-3 text-left transition duration-200 hover:border-ember/35 hover:bg-cream"
                  onClick={() => handleSelectCharacter(character.slug)}
                  type="button"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold tracking-[0.03em] text-ink">{character.name}</p>
                    <p className="truncate text-[11px] uppercase tracking-[0.16em] text-ink/48">{character.role}</p>
                  </div>
                  <div
                    className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gradient-to-br ${character.avatarGradient}`}
                  >
                    {character.imageSrc ? (
                      <Image
                        alt={`Imagem de ${character.name}`}
                        className="object-cover"
                        fill
                        quality={88}
                        sizes="44px"
                        src={character.imageSrc}
                      />
                    ) : null}
                  </div>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className={isJujutsu ? "hidden gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"}>
        {characters.map((character) => (
          <PersonagemCard
            key={character.slug}
            character={character}
            onSelect={handleSelectCharacter}
            variant={animeSlug === "jujutsu-kaisen" ? "jujutsu" : "default"}
          />
        ))}
      </div>

      <PersonagemModal
        key={selectedCharacter?.slug ?? "closed"}
        allCharacters={characters}
        character={selectedCharacter}
        onClose={() => setSelectedSlug(null)}
        onSelectCharacter={(slug) => {
          setSelectedSlug(slug);
          setIsCharacterMenuOpen(false);
        }}
        relations={relations.filter((relation) =>
          selectedCharacter ? selectedCharacter.relationSlugs.includes(relation.slug) : false
        )}
        story={selectedCharacter ? getCharacterStory(selectedCharacter, spoilerLevel) : []}
      />
    </>
  );
}
