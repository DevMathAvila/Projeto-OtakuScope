"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { AnimeMeta, WeeklyUpdate } from "@/content/tipos";
import { SectionTitle } from "@/components/ui/section-title";
import { formatUpdateDateTime } from "@/lib/updates";

export function AllUpdatesView({
  updates,
  animeOptions
}: {
  updates: WeeklyUpdate[];
  animeOptions: AnimeMeta[];
}) {
  const [selectedAnime, setSelectedAnime] = useState("todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return updates.filter((update) => {
      const byAnime = selectedAnime === "todos" ? true : update.animeSlug === selectedAnime;
      const byQuery = normalized
        ? [update.title, update.summary, update.content, update.tags.join(" ")]
            .join(" ")
            .toLowerCase()
            .includes(normalized)
        : true;

      return byAnime && byQuery;
    });
  }, [query, selectedAnime, updates]);

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Atualizações"
        title="Tudo que o Blackmat foi mexendo no mapa"
        description="Dá para filtrar por anime, procurar por palavra-chave ou só descer e ler da mais nova para a mais antiga."
      />

      <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
        <div className="panel space-y-4 p-5">
          <p className="editorial-number text-xs uppercase text-ink/45">Filtro por anime</p>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            <button
              className={`stamp-cut px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] ${
                selectedAnime === "todos" ? "bg-ember text-white" : "border border-ember/18 bg-cream text-ink/70"
              }`}
              onClick={() => setSelectedAnime("todos")}
              type="button"
            >
              Todos
            </button>
            {animeOptions.map((anime) => (
              <button
                key={anime.slug}
                className={`stamp-cut px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.18em] ${
                  selectedAnime === anime.slug
                    ? "bg-ember text-white"
                    : "border border-ember/18 bg-cream text-ink/70"
                }`}
                onClick={() => setSelectedAnime(anime.slug)}
                type="button"
              >
                {anime.title}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="panel p-4">
            <input
              className="w-full rounded-[24px] border border-ember/20 bg-white px-4 py-3 text-base text-ink outline-none placeholder:text-ink/35 sm:px-5 sm:py-4"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Procure por palavras-chave, arcos, personagens..."
              value={query}
            />
          </div>

          <div className="grid gap-4">
            {filtered.map((update) => (
              <article key={update.slug} className="panel space-y-5 p-6 sm:p-7">
                <div className="border-b border-ember/14 pb-4">
                  <p className="editorial-number text-xs uppercase text-ink/45">
                    Postado por Blackmat · {formatUpdateDateTime(update.publishedAt)}
                  </p>
                  <h3 className="mt-3 text-3xl tracking-[0.05em] text-ink sm:text-4xl">{update.title}</h3>
                </div>
                <div className="space-y-4">
                  <p className="text-sm leading-8 text-ink/72">{update.summary}</p>
                  <p className="text-sm leading-8 text-ink/62">{update.content}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {update.tags.map((tag) => (
                    <span
                      key={tag}
                      className="stamp-cut border border-ember/16 bg-cream px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-ink/62"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  className="stamp-cut inline-flex border border-ember/18 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ember"
                  href={`/animes/${update.animeSlug}`}
                >
                  Ir para o anime
                </Link>
                <div className="border-t border-ember/14 pt-4 text-xs uppercase tracking-[0.18em] text-ember/82">
                  Fim da atualização
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
