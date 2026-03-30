import { SearchView } from "@/components/anime/search-view";

export default function SearchPage({
  searchParams
}: {
  searchParams?: {
    query?: string;
  };
}) {
  return <SearchView initialQuery={searchParams?.query ?? ""} />;
}
