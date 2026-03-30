import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "massacre-kamado",
    title: "Massacre da familia Kamado",
    order: 1,
    spoilerLevel: 0,
    description: "O ponto zero da obra. Tanjiro perde a familia e encontra Nezuko transformada.",
    impact: "Tudo o que vem depois carrega esse luto como combustivel.",
    relatedArcSlugs: ["inicio-da-cacada"],
    relatedEpisodeSlugs: ["ep-1-crueldade"]
  },
  {
    slug: "trem-infinito",
    title: "Batalha do Trem Infinito",
    order: 2,
    spoilerLevel: 1,
    description: "A equipe enfrenta um dos primeiros grandes horrores da linha de frente e descobre o preco real de combater os kizuki.",
    impact: "Muda o peso emocional do trio e reorganiza a visao que Tanjiro tem de ser cacador.",
    relatedArcSlugs: ["trem-infinito"],
    relatedEpisodeSlugs: ["ep-33-set-your-heart-ablaze"]
  },
  {
    slug: "treinamento-hashira",
    title: "Treinamento Hashira",
    order: 3,
    spoilerLevel: 2,
    description: "Os sobreviventes se preparam para a reta final em convivio tenso e exigencia extrema.",
    impact: "Transforma preparacao em ante-sala de guerra.",
    relatedArcSlugs: ["treinamento-hashira"],
    relatedEpisodeSlugs: ["ep-63-reunion"]
  }
];
