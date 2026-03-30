import { AnimeCard } from "@/components/anime/anime-card";
import { SectionTitle } from "@/components/ui/section-title";
import { getAnimeList } from "@/lib/getAnime";

export const revalidate = 3600;

export default function AnimeListPage() {
  const animes = getAnimeList();

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="Catalogo"
        title="Escolha seu caos favorito"
        description="A estrutura foi pensada para crescer sem gambiarra. Hoje o mapa ja nasce com Jujutsu Kaisen completo, e a mesma arquitetura recebe novos animes sem retrabalho."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {animes.map((anime) => (
          <AnimeCard key={anime.slug} anime={anime} />
        ))}
      </div>
    </div>
  );
}
