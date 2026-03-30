import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "mergulho-no-mmo",
    title: "Sunraku entra em Shangri-La Frontier",
    order: 1,
    spoilerLevel: 0,
    description: "O protagonista deixa os kusoge de lado e acha um mundo grande o bastante para ele.",
    impact: "A serie firma sua vibe de descoberta e progressao gostosa.",
    relatedArcSlugs: ["entrada-no-jogo"],
    relatedEpisodeSlugs: ["ep-1-first-login"]
  },
  {
    slug: "encontro-com-wezaemon",
    title: "A rota ate Wezaemon",
    order: 2,
    spoilerLevel: 1,
    description: "O anime encosta em conteudo lendario e amplia o senso de mapa vivo.",
    impact: "Leva Sunraku para a zona em que poucos jogadores pisam.",
    relatedArcSlugs: ["bosses-e-lendas"],
    relatedEpisodeSlugs: ["ep-18-wezaemon"]
  },
  {
    slug: "progresso-da-party",
    title: "A party cresce junto",
    order: 3,
    spoilerLevel: 1,
    description: "As aliancas reforcam que o anime tambem funciona como aventura coletiva.",
    impact: "Traz mais camadas de estrategia, ego e companheirismo.",
    relatedArcSlugs: ["party-e-estrategia"],
    relatedEpisodeSlugs: ["ep-50-party-pressure"]
  }
];
