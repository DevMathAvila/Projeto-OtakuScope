import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "pacto-pochita",
    title: "Pacto com Pochita",
    order: 1,
    spoilerLevel: 0,
    description: "Denji deixa de ser so garoto ferrado e vira Chainsaw Man.",
    impact: "O pacto mistura afeto, sobrevivencia e monstruosidade numa origem muito propria.",
    relatedArcSlugs: ["sobrevivencia-imunda"],
    relatedEpisodeSlugs: ["ep-1-dog-and-chainsaw"]
  },
  {
    slug: "vida-na-seguranca-publica",
    title: "Vida na Seguranca Publica",
    order: 2,
    spoilerLevel: 0,
    description: "Denji passa a trabalhar sob Makima e encontra Aki e Power.",
    impact: "A obra ganha sua familia torta e sua principal cadeia de manipulacao.",
    relatedArcSlugs: ["seguranca-publica"],
    relatedEpisodeSlugs: ["ep-8-gunfire"]
  },
  {
    slug: "katana-man",
    title: "Confronto com Katana Man",
    order: 3,
    spoilerLevel: 1,
    description: "A violencia explode e a serie escancara que nao vai brincar de consequencia leve.",
    impact: "Reforca o tom tragico e empurra o grupo para frente na marra.",
    relatedArcSlugs: ["katana-man"],
    relatedEpisodeSlugs: ["ep-12-katana-vs-chainsaw"]
  }
];
