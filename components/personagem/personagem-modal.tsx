"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Character, Relation } from "@/content/tipos";
import { CharacterMentionText } from "@/components/personagem/character-mention-text";

type CharacterViewTab = "resumo" | "historia" | "detalhada";

export function PersonagemModal({
  allCharacters,
  character,
  relations,
  story,
  onClose,
  onSelectCharacter
}: {
  allCharacters: Character[];
  character: Character | null;
  relations: Relation[];
  story: string[];
  onClose: () => void;
  onSelectCharacter: (slug: string | null) => void;
}) {
  const [tab, setTab] = useState<CharacterViewTab>("resumo");

  useEffect(() => {
    if (!character) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [character, onClose]);

  if (!character) {
    return null;
  }

  const connectionItems = relations
    .map((relation) => {
      const otherSlug = relation.from === character.slug ? relation.to : relation.from;
      const otherCharacter = allCharacters.find((item) => item.slug === otherSlug);

      if (!otherCharacter) {
        return null;
      }

      return {
        relation,
        otherCharacter
      };
    })
    .filter((item): item is { relation: Relation; otherCharacter: Character } => item !== null);

  const allyConnections = connectionItems.filter((item) =>
    ["aliado", "mentor", "time", "familia"].includes(item.relation.type)
  );
  const rivalConnections = connectionItems.filter((item) =>
    ["rival", "ameaca"].includes(item.relation.type)
  );
  const excludedCharacterSlugs = [character.slug];

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-[#1a0a00]/45 px-3 py-3 backdrop-blur-md sm:px-4 sm:py-6"
      onClick={onClose}
      role="dialog"
    >
      <div
        className="panel relative h-[94dvh] w-full max-w-6xl overflow-hidden p-0 sm:h-[92vh]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          aria-label="Fechar ficha do personagem"
          className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-ember/18 bg-white/92 text-xl text-ink transition hover:-translate-y-0.5 hover:border-ember hover:text-ember"
          onClick={onClose}
          type="button"
        >
          ×
        </button>

        <div className="flex h-full min-h-0 flex-col">
          <div className={`relative min-h-[120px] overflow-hidden bg-gradient-to-br ${character.avatarGradient} sm:min-h-[135px] lg:min-h-[180px]`}>
            {character.imageSrc ? (
              <Image
                alt={`Imagem de ${character.name}`}
                className="object-cover"
                fill
                quality={92}
                sizes="100vw"
                src={character.imageSrc}
              />
            ) : null}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a0a00]/78 via-[#1a0a00]/38 to-transparent p-4 text-white sm:p-6 lg:p-8">
              <p className="editorial-number text-xs uppercase text-white/70">{character.role}</p>
              <h3 className="mt-2 text-3xl leading-none tracking-[0.05em] sm:text-4xl lg:text-5xl">{character.name}</h3>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-white/84 sm:leading-7 lg:text-base">{character.tagline}</p>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="border-b border-ember/12 px-4 pb-4 pt-4 sm:px-5 sm:pt-5 lg:px-6 lg:pt-6">
              <div className="flex flex-wrap gap-2">
                <TabButton active={tab === "resumo"} label="Resumo" onClick={() => setTab("resumo")} />
                <TabButton active={tab === "historia"} label="Historia" onClick={() => setTab("historia")} />
                <TabButton active={tab === "detalhada"} label="Detalhada" onClick={() => setTab("detalhada")} />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-5 sm:py-5 lg:px-6 lg:py-6">
              {tab === "resumo" ? (
                <div className="space-y-6">
                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                    <InfoCard label="Poderes" value={`${character.powers.length} tecnicas`} />
                    <InfoCard label="Conexoes" value={`${relations.length} vinculos`} />
                    <InfoCard
                      label="Status"
                      value={character.fate?.statusLabel ?? character.dossier?.currentStatus ?? "Ativo na historia"}
                    />
                    <InfoCard label="Origem" value={character.dossier?.birthplace ?? "Em curadoria"} />
                  </div>

                  <div className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
                    <section className="stamp-cut min-w-0 border border-ember/14 bg-cream px-5 py-5">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Quem ele e no tabuleiro</p>
                      <p className="mt-3 break-words text-sm leading-8 text-ink/72">
                        <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.personality} />
                      </p>
                      {character.dossier?.affiliation ? (
                        <p className="mt-4 break-words text-sm leading-8 text-ink/68">
                          <strong className="text-ink">Ligacao principal:</strong>{" "}
                          <CharacterMentionText
                            characters={allCharacters}
                            excludedCharacterSlugs={excludedCharacterSlugs}
                            text={character.dossier.affiliation}
                          />
                        </p>
                      ) : null}
                      {character.dossier?.family?.length ? (
                        <p className="mt-2 break-words text-sm leading-8 text-ink/68">
                          <strong className="text-ink">Familia:</strong>{" "}
                          <CharacterMentionText
                            characters={allCharacters}
                            excludedCharacterSlugs={excludedCharacterSlugs}
                            text={character.dossier.family.join(", ")}
                          />
                        </p>
                      ) : null}
                    </section>

                    <section className="stamp-cut min-w-0 border border-ember/14 bg-white px-5 py-5">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Poderes mais ligados a ele</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {character.powers.map((power) => (
                          <span
                            key={power}
                            className="stamp-cut border border-ember/20 bg-cream px-3 py-2 text-sm text-ink/75"
                          >
                            {power}
                          </span>
                        ))}
                      </div>
                    </section>
                  </div>

                  <section className="space-y-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Conexoes</p>
                    <div className="grid gap-4 xl:grid-cols-2">
                      <ConnectionGroup
                        description="Aliados, mentores, familia e personagens que puxam esse nome para frente."
                        items={allyConnections}
                        label="Aliancas"
                        onSelectCharacter={onSelectCharacter}
                      />
                      <ConnectionGroup
                        description="Rivais, ameacas e personagens que viram conflito direto na historia."
                        items={rivalConnections}
                        label="Conflitos"
                        onSelectCharacter={onSelectCharacter}
                      />
                    </div>
                  </section>
                </div>
              ) : null}

              {tab === "historia" ? (
                <div className="space-y-6">
                  <section className="space-y-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Historia do personagem</p>
                    <div className="space-y-3 text-sm leading-8 text-ink/72">
                      {character.dossier?.birthplace ? (
                        <p>
                          <strong className="text-ink">De onde veio:</strong>{" "}
                          <CharacterMentionText
                            characters={allCharacters}
                            excludedCharacterSlugs={excludedCharacterSlugs}
                            text={character.dossier.birthplace}
                          />
                        </p>
                      ) : null}
                      {story.map((entry) => (
                        <p key={entry}>
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={entry} />
                        </p>
                      ))}
                      {character.dossier?.notes?.map((note) => (
                        <p key={note}>
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={note} />
                        </p>
                      ))}
                    </div>
                  </section>

                  <section className="grid gap-4 xl:grid-cols-2">
                    <StoryGroup
                      description="Esses sao os nomes que constroem o lado humano desse personagem dentro da serie."
                      items={allyConnections}
                      label="Amigos e aliados"
                      onSelectCharacter={onSelectCharacter}
                    />
                    <StoryGroup
                      description="Aqui estao os atritos que empurram o personagem para frente ou jogam ele no caos."
                      items={rivalConnections}
                      label="Inimigos e conflitos"
                      onSelectCharacter={onSelectCharacter}
                    />
                  </section>

                  <section className="space-y-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Onde ele se encaixa no anime</p>
                    <div className="space-y-3 text-sm leading-8 text-ink/72">
                      <p>
                        <strong className="text-ink">Quem ele conhece:</strong>{" "}
                        <CharacterMentionText
                          characters={allCharacters}
                          excludedCharacterSlugs={excludedCharacterSlugs}
                          text={connectionItems.map((item) => item.otherCharacter.name).join(", ") || "Ainda em expansao."}
                        />
                      </p>
                      <p>
                        <strong className="text-ink">Como entra na trama:</strong>{" "}
                        <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.tagline} />
                      </p>
                    </div>
                  </section>

                  {character.fate ? (
                    <section className="space-y-3">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Destino na historia</p>
                      <div className="space-y-3 text-sm leading-8 text-ink/72">
                        <p>
                          <strong className="text-ink">Status:</strong>{" "}
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.fate.statusLabel} />
                        </p>
                        <p>
                          <strong className="text-ink">Como foi:</strong>{" "}
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.fate.how} />
                        </p>
                        <p>
                          <strong className="text-ink">Onde acontece:</strong>{" "}
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.fate.episodeOrArc} />
                        </p>
                        <p>
                          <strong className="text-ink">Responsavel:</strong>{" "}
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.fate.killer} />
                        </p>
                        <p>
                          <strong className="text-ember">Por que isso importa:</strong>{" "}
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.fate.importance} />
                        </p>
                      </div>
                    </section>
                  ) : null}
                </div>
              ) : null}

              {tab === "detalhada" ? (
                <div className="space-y-6">
                  <section className="grid gap-3 md:grid-cols-2">
                    <DetailCard
                      characters={allCharacters}
                      excludedCharacterSlugs={excludedCharacterSlugs}
                      label="De onde veio"
                      value={character.dossier?.birthplace ?? "Ainda vamos preencher esse ponto."}
                    />
                    <DetailCard
                      characters={allCharacters}
                      excludedCharacterSlugs={excludedCharacterSlugs}
                      label="Vinculo principal"
                      value={character.dossier?.affiliation ?? "Escola/alianca em curadoria."}
                    />
                    <DetailCard
                      characters={allCharacters}
                      excludedCharacterSlugs={excludedCharacterSlugs}
                      label="Familia"
                      value={
                        character.dossier?.family && character.dossier.family.length > 0
                          ? character.dossier.family.join(", ")
                          : "Sem familia listada ainda."
                      }
                    />
                    <DetailCard
                      characters={allCharacters}
                      excludedCharacterSlugs={excludedCharacterSlugs}
                      label="Situacao atual"
                      value={character.dossier?.currentStatus ?? character.fate?.statusLabel ?? "Situacao em andamento"}
                    />
                  </section>

                  {character.dossier?.notes?.length ? (
                    <section className="space-y-3">
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Detalhes extras</p>
                      <div className="space-y-2 text-sm leading-8 text-ink/72">
                        {character.dossier.notes.map((note) => (
                          <p key={note}>
                            <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={note} />
                          </p>
                        ))}
                      </div>
                    </section>
                  ) : null}

                  <section className="space-y-3">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">Leitura completa</p>
                    <div className="space-y-3 text-sm leading-8 text-ink/72">
                      {story.map((entry) => (
                        <p key={entry}>
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={entry} />
                        </p>
                      ))}
                      <p>
                        <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.personality} />
                      </p>
                      {character.dossier?.notes?.map((note) => (
                        <p key={note}>
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={note} />
                        </p>
                      ))}
                      {character.fate ? (
                        <p>
                          <CharacterMentionText characters={allCharacters} excludedCharacterSlugs={excludedCharacterSlugs} text={character.fate.importance} />
                        </p>
                      ) : null}
                    </div>
                  </section>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TabButton({
  active,
  label,
  onClick
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      className={`stamp-cut px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] transition ${
        active ? "border border-ember bg-ember text-white" : "border border-ember/14 bg-cream text-ink hover:border-ember/36"
      }`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="stamp-cut min-w-0 border border-ember/14 bg-cream px-4 py-3">
      <p className="editorial-number text-[10px] uppercase text-ink/45">{label}</p>
      <p className="mt-2 break-words text-base leading-7 text-ink lg:text-lg">{value}</p>
    </div>
  );
}

function DetailCard({
  label,
  value,
  characters,
  excludedCharacterSlugs = []
}: {
  label: string;
  value: string;
  characters: Character[];
  excludedCharacterSlugs?: string[];
}) {
  return (
    <div className="stamp-cut min-w-0 border border-ember/14 bg-cream px-4 py-4">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ember">{label}</p>
      <p className="mt-3 break-words text-sm leading-7 text-ink/72">
        <CharacterMentionText characters={characters} excludedCharacterSlugs={excludedCharacterSlugs} text={value} />
      </p>
    </div>
  );
}

function ConnectionGroup({
  label,
  description,
  items,
  onSelectCharacter
}: {
  label: string;
  description: string;
  items: { relation: Relation; otherCharacter: Character }[];
  onSelectCharacter: (slug: string | null) => void;
}) {
  return (
    <div className="stamp-cut min-w-0 border border-ember/14 bg-cream px-5 py-5">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">{label}</p>
      <p className="mt-2 text-sm leading-7 text-ink/62">{description}</p>
      <div className="mt-4 space-y-3">
        {items.length > 0 ? (
          items.map((item) => (
            <button
              key={item.relation.slug}
              className="w-full min-w-0 rounded-[22px] border border-ember/18 bg-white px-4 py-4 text-left transition hover:-translate-y-0.5 hover:border-ember/34"
              onClick={() => onSelectCharacter(item.otherCharacter.slug)}
              type="button"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-lg text-ink">{item.otherCharacter.name}</p>
                  <p className="editorial-number mt-1 text-[10px] uppercase text-ember">{item.relation.type}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">Abrir</span>
              </div>
              <p className="mt-3 break-words text-sm leading-7 text-ink/66">{item.relation.summary}</p>
            </button>
          ))
        ) : (
          <p className="text-sm leading-7 text-ink/58">Ainda nao ha conexoes desse tipo abertas aqui.</p>
        )}
      </div>
    </div>
  );
}

function StoryGroup({
  label,
  description,
  items,
  onSelectCharacter
}: {
  label: string;
  description: string;
  items: { relation: Relation; otherCharacter: Character }[];
  onSelectCharacter: (slug: string | null) => void;
}) {
  return (
    <div className="stamp-cut min-w-0 border border-ember/14 bg-cream px-5 py-5">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember">{label}</p>
      <p className="mt-2 text-sm leading-7 text-ink/62">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.length > 0 ? (
          items.map((item) => (
            <button
              key={item.relation.slug}
              className="stamp-cut border border-ember/18 bg-white px-3 py-2 text-sm text-ink transition hover:border-ember/36 hover:text-ember"
              onClick={() => onSelectCharacter(item.otherCharacter.slug)}
              type="button"
            >
              {item.otherCharacter.name}
            </button>
          ))
        ) : (
          <p className="text-sm leading-7 text-ink/58">Ainda nao ha nomes mapeados aqui.</p>
        )}
      </div>
    </div>
  );
}
