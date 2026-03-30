import type { AnimeContent } from "@/content/tipos";
import { arcs } from "./arcos";
import { easterEggs } from "./easter-eggs";
import { episodes } from "./episodios";
import { meta } from "./index";
import { characters } from "./personagens";
import { powers } from "./poderes";
import { relations } from "./relacoes";
import { timeline } from "./timeline";

export const shangriLaFrontierContent: AnimeContent = {
  meta,
  arcs,
  episodes,
  characters,
  relations,
  powers,
  timeline,
  easterEggs
};
