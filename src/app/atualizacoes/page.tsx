import { AllUpdatesView } from "@/components/anime/all-updates-view";
import { getAnimeList } from "@/lib/getAnime";
import { getWeeklyUpdates } from "@/lib/updates";

export const revalidate = 3600;

export default function UpdatesPage() {
  const updates = getWeeklyUpdates();
  const animeOptions = getAnimeList();

  return <AllUpdatesView animeOptions={animeOptions} updates={updates} />;
}
