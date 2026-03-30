import Image from "next/image";
import type { Character } from "@/content/tipos";

export function PersonagemCard({
  character,
  onSelect
}: {
  character: Character;
  onSelect: (slug: string) => void;
}) {
  return (
    <button
      className="panel group flex h-full flex-col gap-3 p-3 text-left transition duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-ember/40"
      onClick={() => onSelect(character.slug)}
      type="button"
    >
      <div className={`stamp-cut relative aspect-[4/5] overflow-hidden bg-gradient-to-br ${character.avatarGradient}`}>
        {character.imageSrc ? (
          <Image
            alt={`Imagem de ${character.name}`}
            className="object-cover transition duration-300 group-hover:scale-[1.04]"
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 20vw"
            src={character.imageSrc}
          />
        ) : null}
      </div>
      <div className="space-y-1">
        <p className="editorial-number text-[10px] uppercase text-ink/42">{character.role}</p>
        <h3 className="text-xl leading-tight tracking-[0.04em] text-ink">{character.name}</h3>
        <p className="line-clamp-2 text-xs leading-6 text-ink/62">{character.tagline}</p>
      </div>
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ember transition group-hover:text-ink">
        Abrir ficha
      </span>
    </button>
  );
}
