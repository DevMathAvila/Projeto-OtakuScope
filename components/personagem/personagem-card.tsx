import Image from "next/image";
import type { Character } from "@/content/tipos";

export function PersonagemCard({
  character,
  onSelect,
  variant = "default"
}: {
  character: Character;
  onSelect: (slug: string) => void;
  variant?: "default" | "jujutsu";
}) {
  const isJujutsu = variant === "jujutsu";

  return (
    <button
      className={[
        "panel group flex h-full flex-col gap-3 p-3 text-left transition duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-ember/40",
        isJujutsu
          ? "border-ink/10 bg-gradient-to-br from-[#f4f0ea] via-[#efe7dc] to-[#e7ddd2] shadow-[0_20px_45px_rgba(43,16,0,0.08)]"
          : ""
      ].join(" ")}
      onClick={() => onSelect(character.slug)}
      type="button"
    >
      <div
        className={[
          `stamp-cut relative aspect-[4/5] overflow-hidden rounded-[22px] bg-gradient-to-br ${character.avatarGradient}`,
          isJujutsu ? "ring-1 ring-black/5" : ""
        ].join(" ")}
      >
        {character.imageSrc ? (
          <Image
            alt={`Imagem de ${character.name}`}
            className="object-cover transition duration-300 group-hover:scale-[1.04]"
            fill
            quality={92}
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, (max-width: 1536px) 18vw, 280px"
            src={character.imageSrc}
          />
        ) : null}
      </div>
      <div className="space-y-1">
        <p className={`editorial-number text-[10px] uppercase ${isJujutsu ? "text-ink/52" : "text-ink/42"}`}>
          {character.role}
        </p>
        <h3 className="text-xl leading-tight tracking-[0.04em] text-ink">{character.name}</h3>
        <p className={`line-clamp-2 text-xs leading-6 ${isJujutsu ? "text-ink/72" : "text-ink/62"}`}>
          {character.tagline}
        </p>
      </div>
      <span
        className={`text-xs font-semibold uppercase tracking-[0.16em] transition group-hover:text-ink ${
          isJujutsu ? "text-ember/90" : "text-ember"
        }`}
      >
        Abrir ficha
      </span>
    </button>
  );
}
