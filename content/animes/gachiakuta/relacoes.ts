import type { Relation } from "@/content/tipos";

export const relations: Relation[] = [
  {
    slug: "rudo-enjin",
    from: "rudo",
    to: "enjin",
    type: "mentor",
    spoilerLevel: 0,
    summary: "Enjin funciona como ponte entre o caos bruto de Rudo e a lógica real do submundo."
  },
  {
    slug: "rudo-chiwa",
    from: "rudo",
    to: "chiwa",
    type: "aliado",
    spoilerLevel: 1,
    summary: "Chiwa ajuda a puxar Rudo para dentro do funcionamento do grupo em vez de deixá-lo só reagindo no impulso."
  }
];
