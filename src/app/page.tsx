import { AnimeCard } from "@/components/anime/anime-card";
import { BlackmatPicksSection } from "@/components/anime/blackmat-picks-section";
import { HomeBannerCarousel } from "@/components/anime/home-banner-carousel";
import { WeeklyUpdatesSection } from "@/components/anime/weekly-updates-section";
import { homeBanners } from "@/content/home-banners";
import { SectionTitle } from "@/components/ui/section-title";
import { getAnimeList } from "@/lib/getAnime";

export default function HomePage() {
  const animes = getAnimeList().filter(
    (anime) =>
      anime.slug !== "shangri-la-frontier" &&
      anime.slug !== "sakamoto-days" &&
      anime.slug !== "dorohedoro"
  );

  return (
    <div className="space-y-16">
      <HomeBannerCarousel banners={homeBanners} />

      <section className="space-y-8">
        <SectionTitle
          eyebrow="Mapa rapido"
          title="Achar o resumo do seu anime preferido nunca foi tão fácil."
          description="Otaku Scope organiza o caos em camadas: historia, personagens, linha do tempo, poderes e detalhes escondidos. Se uma parte te confundiu, a ideia aqui e destrinchar sem matar a emoção."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {animes.map((anime) => (
            <AnimeCard key={anime.slug} anime={anime} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Historia completa sem neblina",
            text: "Cada arco vira uma rota clara. Voce entende o que aconteceu e por que aquilo pesa tanto depois."
          },
          {
            title: "Relacoes que fazem sentido",
            text: "A gente puxa o fio entre aliado, rival, mentor e ameaca para voce nao precisar remontar tudo sozinho."
          },
          {
            title: "Spoiler no seu ritmo",
            text: "O nivel fica salvo localmente, entao da para navegar com seguranca ou mergulhar de vez no caos."
          }
        ].map((item) => (
          <article key={item.title} className="panel p-6">
            <h3 className="text-3xl tracking-[0.05em] text-ink">{item.title}</h3>
            <p className="mt-3 text-sm leading-8 text-ink/65">{item.text}</p>
          </article>
        ))}
      </section>

      <BlackmatPicksSection />
      <WeeklyUpdatesSection />
    </div>
  );
}
