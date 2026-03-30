import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "dupla-dungeon",
    title: "A dupla dungeon muda tudo",
    order: 1,
    spoilerLevel: 0,
    description: "Jinwoo entra no pior tipo de raid possivel e sai reescrito.",
    impact: "O mundo para de ter um cacador fraco e passa a gestar uma anomalia.",
    relatedArcSlugs: ["dupla-dungeon"],
    relatedEpisodeSlugs: ["ep-1-im-used-to-it"]
  },
  {
    slug: "sistema-acorda",
    title: "O Sistema assume o controle da progressao",
    order: 2,
    spoilerLevel: 1,
    description: "Treino, missoes e recompensas transformam Jinwoo em algo sem precedente.",
    impact: "A ascensao deixa de ser sorte e vira processo constante.",
    relatedArcSlugs: ["ascensao-das-sombras"],
    relatedEpisodeSlugs: ["ep-12-arise"]
  },
  {
    slug: "arise-global",
    title: "A sombra de Jinwoo vira questao global",
    order: 3,
    spoilerLevel: 2,
    description: "A escala do conflito sobe para alem das dungeons locais e puxa o protagonista para o centro do tabuleiro mundial.",
    impact: "O anime troca progressao isolada por guerra de escala maior.",
    relatedArcSlugs: ["ameaca-global"],
    relatedEpisodeSlugs: ["ep-25-on-to-the-next-target"]
  }
];
