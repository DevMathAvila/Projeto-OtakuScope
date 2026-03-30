import type { Relation } from "@/content/tipos";

export const relations: Relation[] = [
  { slug: "denji-makima", from: "denji", to: "makima", type: "mentor", spoilerLevel: 0, summary: "Makima oferece a Denji a ilusão de cuidado que ele nunca teve, e justamente por isso a relacao e tao perigosa." },
  { slug: "denji-power", from: "denji", to: "power", type: "time", spoilerLevel: 0, summary: "Dois desajustados que comecam no atrito e viram parte do coracao torto da obra." },
  { slug: "denji-aki", from: "denji", to: "aki-hayakawa", type: "time", spoilerLevel: 0, summary: "Aki vira a coluna de convivio de Denji, mesmo resmungando o tempo inteiro para isso funcionar." },
  { slug: "power-aki", from: "power", to: "aki-hayakawa", type: "time", spoilerLevel: 0, summary: "Aki e Power vivem numa guerra domestica constante que, no fundo, ajuda a construir uma familia improvisada." }
];
