import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "dedo-de-sukuna",
    title: "Yuji engole o dedo de Sukuna",
    order: 1,
    spoilerLevel: 0,
    description: "A decisão que parecia improviso salva amigos e implode a vida normal do protagonista.",
    impact: "É o gatilho que liga destino pessoal, execução programada e guerra sobrenatural.",
    relatedArcSlugs: ["introducao"],
    relatedEpisodeSlugs: ["ep-1-ryomen-sukuna"]
  },
  {
    slug: "evento-de-kyoto",
    title: "Intercambio de Kyoto",
    order: 2,
    spoilerLevel: 1,
    description: "O torneio entre escolas revela alianças, atritos e o quanto a geração nova está sendo empurrada para a linha de frente.",
    impact: "Serve como vitrine de habilidades e como preparação emocional para desastres maiores.",
    relatedArcSlugs: ["evento-de-kyoto"],
    relatedEpisodeSlugs: ["ep-20-nao-padronizado"]
  },
  {
    slug: "despertar-de-gojo",
    title: "Gojo lembra ao mundo quem manda",
    order: 3,
    spoilerLevel: 1,
    description: "Vários combates reforçam que Gojo opera em outra matemática.",
    impact: "A dependência coletiva nesse poder vira parte central do problema.",
    relatedArcSlugs: ["introducao"],
    relatedEpisodeSlugs: ["ep-7-assalto"]
  },
  {
    slug: "incidente-de-shibuya",
    title: "Incidente de Shibuya",
    order: 4,
    spoilerLevel: 2,
    description: "A operação em Shibuya desmonta o elenco, destrói certezas e empurra a narrativa para um estágio muito mais cruel.",
    impact: "Depois desse ponto, a obra para de fingir que dá para voltar ao que era antes.",
    relatedArcSlugs: ["incidente-de-shibuya"],
    relatedEpisodeSlugs: ["ep-36-o-corte", "ep-47-trovao"]
  },
  {
    slug: "jogos-do-abate",
    title: "Jogos do Abate comecam",
    order: 5,
    spoilerLevel: 3,
    description: "O conflito vira sistema, regra e sobrevivência em escala muito maior.",
    impact: "A história expande o mapa e puxa o debate sobre poder, corpo e controle para outro nível.",
    relatedArcSlugs: ["jogos-do-abate"],
    relatedEpisodeSlugs: []
  }
];
