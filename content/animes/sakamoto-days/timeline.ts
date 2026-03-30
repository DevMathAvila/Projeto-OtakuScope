import type { TimelineEvent } from "@/content/tipos";

export const timeline: TimelineEvent[] = [
  {
    slug: "aposentadoria-do-sakamoto",
    title: "Sakamoto abandona a vida de assassino",
    order: 1,
    spoilerLevel: 0,
    description:
      "A lenda do submundo troca matanca por familia, casamento e mercadinho.",
    impact:
      "Cria a tensao principal da obra: proteger paz domestica contra um passado que nao aceita fim.",
    relatedArcSlugs: ["aposentadoria-impossivel"],
    relatedEpisodeSlugs: ["ep-1-legend-in-apron"]
  },
  {
    slug: "shin-chega-na-loja",
    title: "Shin entra no nucleo da loja",
    order: 2,
    spoilerLevel: 0,
    description:
      "O antigo contato do submundo encontra o novo Sakamoto e vira parte da rotina.",
    impact:
      "A obra ganha seu primeiro grande parceiro de campo e convivencia.",
    relatedArcSlugs: ["aliados-da-loja"],
    relatedEpisodeSlugs: ["ep-4-shin-joins"]
  },
  {
    slug: "submundo-em-colisao",
    title: "O submundo volta a cercar Sakamoto",
    order: 3,
    spoilerLevel: 1,
    description:
      "Assassinos e organizacoes fazem a aposentadoria do protagonista parecer piada perigosa.",
    impact:
      "Aumenta a escala e reforca que o passado continua cobrando conta.",
    relatedArcSlugs: ["submundo-em-escalada"],
    relatedEpisodeSlugs: ["ep-11-assassins-close-in"]
  }
];
