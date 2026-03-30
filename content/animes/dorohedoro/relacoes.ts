import type { Relation } from "@/content/tipos";

export const relations: Relation[] = [
  {
    slug: "caiman-nikaido",
    from: "caiman",
    to: "nikaido",
    type: "aliado",
    spoilerLevel: 0,
    summary:
      "Os dois formam uma das duplas mais gostosas de acompanhar: sobrevivencia, humor, carinho torto e lealdade real."
  },
  {
    slug: "caiman-en",
    from: "caiman",
    to: "en",
    type: "rival",
    spoilerLevel: 1,
    summary:
      "A relacao entre os dois mistura misterio, confronto e o prazer de ver faccoes muito vivas se chocando."
  },
  {
    slug: "caiman-shin",
    from: "caiman",
    to: "shin",
    type: "rival",
    spoilerLevel: 1,
    summary:
      "Quando esses dois encostam, a obra ganha energia de confronto bruto e divertido."
  },
  {
    slug: "nikaido-en",
    from: "nikaido",
    to: "en",
    type: "ameaca",
    spoilerLevel: 1,
    summary:
      "A conexao entre Nikaido e En empurra a trama para muito alem da rotina de caca do comeco."
  },
  {
    slug: "en-shin",
    from: "en",
    to: "shin",
    type: "time",
    spoilerLevel: 1,
    summary:
      "Shin e um dos bracos mais confiaveis da familia En, e isso da ao grupo uma cara de faccao de verdade."
  },
  {
    slug: "en-noi",
    from: "en",
    to: "noi",
    type: "time",
    spoilerLevel: 1,
    summary:
      "Noi ajuda a mostrar que a familia En funciona quase como casa de trabalho para monstros muito carismaticos."
  },
  {
    slug: "shin-noi",
    from: "shin",
    to: "noi",
    type: "aliado",
    spoilerLevel: 1,
    summary:
      "A dupla Shin e Noi tem uma das melhores quimicas da obra, equilibrando brutalidade, humor e parceria."
  }
];
