import Image from "next/image";
import Link from "next/link";
import type { AnimeMeta } from "@/content/tipos";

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
            quality={92}
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
            src={anime.coverImageSrc}
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,10,0,0.08),rgba(26,10,0,0.3))]" />
        <div className="absolute left-4 top-4">
          <span className="stamp-cut inline-flex w-fit max-w-none items-center gap-2 whitespace-nowrap border border-white/35 bg-[rgba(26,10,0,0.58)] px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-sm sm:text-[10px] sm:tracking-[0.12em]">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff6b57] opacity-80" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ff4d3d] shadow-[0_0_14px_rgba(255,77,61,0.8)]" />
            </span>
            {statusLabel[anime.status]}
          </span>
        </div>
        <div className="absolute bottom-4 right-4 flex justify-end">
          <span className="stamp-cut max-w-[82%] border border-white/18 bg-[rgba(255,248,240,0.94)] px-3 py-2 text-right text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5a2100] shadow-[0_12px_32px_rgba(0,0,0,0.16)] backdrop-blur-sm sm:max-w-[72%]">
            {anime.releaseDay}
          </span>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <h3 className="text-3xl tracking-[0.05em] text-ink">{anime.title}</h3>
          <p className="text-sm leading-7 text-ink/65">{anime.subtitle}</p>
        </div>
      </div>
    </Link>
  );
}
