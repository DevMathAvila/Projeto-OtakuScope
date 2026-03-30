"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionTitle } from "@/components/ui/section-title";
import { useSpoilerLevel } from "@/hooks/useSpoilerLevel";
import { searchAll } from "@/lib/busca";

export function SearchView({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const { spoilerLevel } = useSpoilerLevel();
  const results = useMemo(() => searchAll(query, spoilerLevel), [query, spoilerLevel]);

  return (
    <div className="space-y-8">
      <SectionTitle
        eyebrow="Busca global"
        title="Procure personagem, evento ou anime sem precisar lembrar onde viu aquilo"
        description="Hoje a busca usa indexacao simples e rapida. Depois ela pode evoluir para fuzzy search sem quebrar a estrutura."
      />

      <div className="panel p-4">
        <input
          className="w-full rounded-[24px] border border-ember/20 bg-white px-5 py-4 text-base text-ink outline-none placeholder:text-ink/35"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ex.: Gojo, Shibuya, Black Flash..."
          value={query}
        />
      </div>

      {results.length === 0 ? (
        <EmptyState
          title="Nada apareceu por enquanto"
          description="Se a busca ficou vazia, pode ser o termo ou o seu nivel de spoiler atual escondendo resultados mais avancados."
        />
      ) : (
        <div className="grid gap-4">
          {results.map((result) => (
            <Link
              key={`${result.type}-${result.title}`}
              className="panel block p-6 transition duration-200 hover:-translate-y-0.5 hover:border-ember/40"
              href={result.href}
            >
              <p className="editorial-number text-xs uppercase text-ink/45">{result.type}</p>
              <h3 className="mt-3 text-3xl tracking-[0.05em] text-ink">{result.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ink/65">{result.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
