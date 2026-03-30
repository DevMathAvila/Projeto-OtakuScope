import { notFound } from "next/navigation";
import { AnimeEpisodesView } from "@/components/anime/anime-episodes-view";
import { getAnimeBySlug, getAnimeSlugs } from "@/lib/getAnime";

export const revalidate = 3600;

export function generateStaticParams() {
  return getAnimeSlugs().map((slug) => ({ slug }));
}

export default async function AnimeEpisodesPage({
  params
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const { slug } = await params;
  const anime = getAnimeBySlug(slug);

  if (!anime) {
    notFound();
  }

  return <AnimeEpisodesView anime={anime} />;
}
