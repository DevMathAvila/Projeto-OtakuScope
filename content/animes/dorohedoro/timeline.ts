import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "amnesia-do-caiman",
    title: "Caiman acorda sem memoria",
    order: 1,
    spoilerLevel: 0,
    description:
      "A obra comeca com um protagonista quebrado por dentro e fisicamente absurdo por fora.",
    impact:
      "O misterio da identidade dele vira o fio condutor para navegar um mundo aparentemente sem ordem.",
    relatedArcSlugs: ["caiman-em-busca"],
    relatedEpisodeSlugs: ["ep-1-caiman"]
  },
  {
    slug: "familia-en",
    title: "A familia En entra de vez no jogo",
    order: 2,
    spoilerLevel: 1,
    description:
      "O lado dos feiticeiros deixa de ser pano de fundo e vira um dos motores mais divertidos da serie.",
    impact:
      "Expande o universo e transforma o conflito em algo muito mais rico do que caca simples.",
    relatedArcSlugs: ["familia-en"],
    relatedEpisodeSlugs: ["ep-6-en-family"]
  },
  {
    slug: "buraco-em-guerra",
    title: "Buraco entra em fase de guerra torta",
    order: 3,
    spoilerLevel: 1,
    description:
      "As linhas entre investigacao, vinganca, faccao e sobrevivencia ficam cada vez mais emboladas.",
    impact:
      "Dorohedoro mostra que consegue escalar sem perder sua personalidade anarica.",
    relatedArcSlugs: ["buraco-em-guerra"],
    relatedEpisodeSlugs: ["ep-12-the-hunt-continues"]
  }
];
