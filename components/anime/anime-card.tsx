import Image from "next/image";
import Link from "next/link";
import type { AnimeMeta } from "@/content/tipos";
import { Badge } from "@/components/ui/badge";

const statusLabel: Record<AnimeMeta["status"], string> = {
  "em-lancamento": "Em lancamento",
  concluido: "Concluido",
  hiato: "Hiato"
};

export function AnimeCard({ anime }: { anime: AnimeMeta }) {
  return (
    <Link
      className="group panel overflow-hidden transition duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-ember/40"
      href={`/animes/${anime.slug}`}
    >
      <div className={`relative h-52 w-full overflow-hidden bg-gradient-to-br ${anime.coverGradient}`}>
        {anime.coverImageSrc ? (
          <Image
            alt={`Capa de ${anime.title}`}
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
            fill
            sizes="(max-width: 1280px) 100vw, 33vw"
            src={anime.coverImageSrc}
          />
        ) : null}
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <Badge>{statusLabel[anime.status]}</Badge>
          <span className="editorial-number text-xs uppercase text-ink/45">{anime.releaseDay}</span>
        </div>
        <div className="space-y-2">
          <h3 className="text-3xl tracking-[0.05em] text-ink">{anime.title}</h3>
          <p className="text-sm leading-7 text-ink/65">{anime.subtitle}</p>
        </div>
      </div>
    </Link>
  );
}
