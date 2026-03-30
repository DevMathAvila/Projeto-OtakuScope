import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "queda-rudo",
    title: "Rudo e jogado no abismo",
    order: 1,
    spoilerLevel: 0,
    description: "A queda transforma revolta pessoal em conflito de mundo inteiro.",
    impact: "É o ponto que faz a obra sair do drama social e entrar no terror de sobrevivência.",
    relatedArcSlugs: ["queda-no-abismo"],
    relatedEpisodeSlugs: ["ep-1-descarte"]
  },
  {
    slug: "encontro-limpadores",
    title: "Rudo encontra os Limpadores",
    order: 2,
    spoilerLevel: 1,
    description: "A trama ganha estrutura, facção e leitura de regras.",
    impact: "É aqui que o mundo deixa de ser só agressão e vira sistema.",
    relatedArcSlugs: ["os-limpadores"],
    relatedEpisodeSlugs: ["ep-2-limpadores"]
  }
];
