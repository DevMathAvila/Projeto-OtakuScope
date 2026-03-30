import type { Relation } from "@/content/tipos";

export const relations: Relation[] = [
  { slug: "tanjiro-nezuko", from: "tanjiro-kamado", to: "nezuko-kamado", type: "familia", spoilerLevel: 0, summary: "A relacao mais importante da obra. Tudo gira em torno de salvar Nezuko sem perder quem eles eram." },
  { slug: "tanjiro-giyu", from: "tanjiro-kamado", to: "giyu-tomioka", type: "mentor", spoilerLevel: 0, summary: "Giyu abre a primeira fresta de esperanca para Tanjiro quando o mundo parecia so condenacao." },
  { slug: "tanjiro-rengoku", from: "tanjiro-kamado", to: "kyojuro-rengoku", type: "mentor", spoilerLevel: 1, summary: "Rengoku funciona como exemplo vivo do que e carregar chama, dever e sacrificio ate o ultimo segundo." },
  { slug: "tanjiro-inosuke", from: "tanjiro-kamado", to: "inosuke-hashibira", type: "time", spoilerLevel: 0, summary: "Os dois constroem amizade no atrito. Um organiza, o outro explode." },
  { slug: "tanjiro-zenitsu", from: "tanjiro-kamado", to: "zenitsu-agatsuma", type: "time", spoilerLevel: 0, summary: "Zenitsu e Tanjiro funcionam como dupla onde paciencia e caos emocional se equilibram do jeito mais improvavel." }
];
