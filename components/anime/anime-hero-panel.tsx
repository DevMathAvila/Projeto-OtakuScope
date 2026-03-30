"use client";

import Image from "next/image";
import type { AnimeContent } from "@/content/tipos";
import { Badge } from "@/components/ui/badge";

export function AnimeHeroPanel({ anime }: { anime: AnimeContent }) {
  const statusLabel =
    anime.meta.status === "em-lancamento"
      ? "Em lancamento"
      : anime.meta.status === "concluido"
        ? "Concluido"
        : "Hiato";

  return (
    <section className="panel overflow-hidden bg-white">
      <div className={`relative h-[320px] bg-gradient-to-br ${anime.meta.coverGradient} sm:h-[380px]`}>
        {anime.meta.pageBannerSrc ? (
          <Image
            alt={`Banner de ${anime.meta.title}`}
            className="object-cover object-center"
            fill
            priority
            sizes="100vw"
            src={anime.meta.pageBannerSrc}
          />
        ) : null}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(255,255,255,0.02)_0%,_rgba(43,16,0,0.5)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(26,10,0,0.68)_0%,_rgba(26,10,0,0.3)_44%,_rgba(26,10,0,0.58)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <div className="flex flex-wrap gap-3">
            {anime.meta.tags.map((tag) => (
              <Badge key={tag} className="border-white/35 bg-white/10 text-white shadow-none">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="mt-5 space-y-3">
            <div className="inline-flex w-fit items-center gap-3 rounded-full border border-white/20 bg-[rgba(26,10,0,0.44)] px-4 py-2 shadow-[0_10px_28px_rgba(0,0,0,0.18)] backdrop-blur-sm">
              {anime.meta.status === "em-lancamento" ? (
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff4d4d] opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-[#ff3b30] shadow-[0_0_16px_rgba(255,59,48,0.6)]" />
                </span>
              ) : null}
              <p className="editorial-number text-xs uppercase text-white">{statusLabel}</p>
            </div>
            <h1 className="text-5xl leading-[0.92] tracking-[0.06em] text-white sm:text-6xl lg:text-7xl">
              {anime.meta.title}
            </h1>
            <p className="max-w-3xl text-base leading-8 text-white/88 sm:text-lg">{anime.meta.subtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
