import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "recrutamento-expedicao",
    title: "Gabimaru entra na expedicao",
    order: 1,
    spoilerLevel: 0,
    description: "A promessa de anistia puxa a trama para dentro da ilha.",
    impact: "É o ponto que transforma execução em jornada de sobrevivência.",
    relatedArcSlugs: ["expedicao-a-ilha"],
    relatedEpisodeSlugs: ["ep-1-gabimaru"]
  },
  {
    slug: "entrada-na-ilha",
    title: "A ilha revela sua verdadeira cara",
    order: 2,
    spoilerLevel: 0,
    description: "A expedição descobre que o paraíso da lenda está muito mais perto do horror do que da salvação.",
    impact: "Muda o eixo da obra de aventura perigosa para pesadelo fascinante.",
    relatedArcSlugs: ["expedicao-a-ilha"],
    relatedEpisodeSlugs: ["ep-4-ilha-paraiso"]
  },
  {
    slug: "encontro-tensen",
    title: "O Tensen entra em cena",
    order: 3,
    spoilerLevel: 1,
    description: "A ameaça deixa de ser abstrata e ganha rosto, lógica e escala.",
    impact: "É aqui que a leitura técnica da ilha realmente começa.",
    relatedArcSlugs: ["segredos-do-tensen"],
    relatedEpisodeSlugs: ["ep-9-tensen"]
  }
];
