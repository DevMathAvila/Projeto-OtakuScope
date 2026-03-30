import type { Relation } from "@/content/tipos";

export const relations: Relation[] = [
  {
    slug: "gabimaru-sagiri",
    from: "gabimaru",
    to: "sagiri",
    type: "aliado",
    spoilerLevel: 0,
    summary: "Gabimaru e Sagiri seguram um dos eixos emocionais mais importantes da obra: matar, sobreviver e ainda tentar manter alguma integridade."
  },
  {
    slug: "sagiri-yuzuriha",
    from: "sagiri",
    to: "yuzuriha",
    type: "time",
    spoilerLevel: 1,
    summary: "A convivência entre as duas ajuda a abrir leituras diferentes sobre sobrevivência, moral e improviso."
  }
];
