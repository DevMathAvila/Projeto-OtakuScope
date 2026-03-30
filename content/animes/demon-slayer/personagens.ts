import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "tanjiro-kamado",
    name: "Tanjiro Kamado",
    aliases: ["Tanjiro", "Kamado"],
    role: "Protagonista e cacador",
    spoilerLevel: 0,
    avatarGradient: "from-[#ff8d5c] to-[#8a2b15]",
    tagline: "Gentileza afiada por luto e uma teimosia que se recusa a desistir da irma.",
    story: [
      { level: 0, text: "Tanjiro entra na historia como irmao mais velho, trabalhador e absurdamente humano. Isso faz toda a tragedia inicial pesar em dobro." },
      { level: 1, text: "Ao virar cacador, ele nao perde empatia. A grande forca do personagem e lutar sem abrir mao da capacidade de ver dor ate no inimigo." },
      { level: 2, text: "Nos arcos mais pesados, Tanjiro deixa de ser so promissor e vira eixo real da guerra contra Muzan." }
    ],
    personality: "Bondoso, disciplinado e emocionalmente resistente.",
    powers: ["Respiracao da Agua", "Respiracao do Sol", "Olfato apurado"],
    relationSlugs: ["tanjiro-nezuko", "tanjiro-giyu", "tanjiro-rengoku", "tanjiro-inosuke", "tanjiro-zenitsu"]
  },
  {
    slug: "nezuko-kamado",
    name: "Nezuko Kamado",
    aliases: ["Nezuko"],
    role: "Irma de Tanjiro e oni",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffb0c9] to-[#b83280]",
    tagline: "O coracao da obra vive no conflito dela: oni por fora, familia por dentro.",
    story: [
      { level: 0, text: "Nezuko sobrevive ao massacre, mas como oni. A serie transforma isso no conflito mais importante do inicio." },
      { level: 1, text: "Ela protege Tanjiro, luta ao lado dele e vira prova viva de que a fronteira entre monstro e humanidade e menos simples do que o sistema gosta de dizer." }
    ],
    personality: "Protetora, feroz e profundamente ligada a memoria da familia.",
    powers: ["Sangue explosivo", "Regeneracao oni", "Forca brutal"],
    relationSlugs: ["tanjiro-nezuko"]
  },
  {
    slug: "giyu-tomioka",
    name: "Giyu Tomioka",
    aliases: ["Giyu", "Tomioka"],
    role: "Hashira da Agua",
    spoilerLevel: 0,
    avatarGradient: "from-[#8ed7ff] to-[#1d4ed8]",
    tagline: "O homem que corta seco, mas enxerga o suficiente para nao reduzir tudo a regra.",
    story: [
      { level: 0, text: "Giyu e a primeira ponte entre Tanjiro e o mundo dos Hashira. Ele podia encerrar a historia ali, mas escolhe abrir uma possibilidade." }
    ],
    personality: "Contido, etico e mais gentil do que o rosto fechado sugere.",
    powers: ["Respiracao da Agua", "Tecnica do mar calmo"],
    relationSlugs: ["tanjiro-giyu"]
  },
  {
    slug: "kyojuro-rengoku",
    name: "Kyojuro Rengoku",
    aliases: ["Rengoku"],
    role: "Hashira das Chamas",
    spoilerLevel: 1,
    avatarGradient: "from-[#ffd27d] to-[#ff6b00]",
    tagline: "Luz, carisma e um senso de dever que incendeia ate quem fica depois dele.",
    story: [
      { level: 1, text: "Rengoku aparece como energia pura e vira muito rapido um simbolo do que significa ser Hashira quando a luta cobra tudo." }
    ],
    personality: "Inspirador, firme e impossivel de ignorar.",
    powers: ["Respiracao das Chamas", "Presenca ofensiva esmagadora"],
    relationSlugs: ["tanjiro-rengoku"],
    fate: {
      spoilerLevel: 1,
      statusLabel: "Morto",
      how: "Rengoku cai no confronto que fecha o Trem Infinito depois de segurar um inimigo muito acima do nivel comum.",
      episodeOrArc: "Trem Infinito",
      killer: "Akaza",
      importance: "A morte dele vira uma das maiores combustoes emocionais da obra e marca Tanjiro para sempre."
    }
  },
  {
    slug: "inosuke-hashibira",
    name: "Inosuke Hashibira",
    aliases: ["Inosuke"],
    role: "Aliado impulsivo",
    spoilerLevel: 0,
    avatarGradient: "from-[#bfd4dd] to-[#31525b]",
    tagline: "Barulho, instinto e um jeito torto de mostrar lealdade real.",
    story: [
      { level: 0, text: "Inosuke entra como puro caos, mas logo mostra que sua agressividade tambem esconde fome de pertencimento e respeito." }
    ],
    personality: "Explosivo, orgulhoso e surpreendentemente sensivel por baixo do grito.",
    powers: ["Respiracao da Besta", "Instinto espacial"],
    relationSlugs: ["tanjiro-inosuke"]
  },
  {
    slug: "zenitsu-agatsuma",
    name: "Zenitsu Agatsuma",
    aliases: ["Zenitsu"],
    role: "Aliado e espadachim relampago",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffe082] to-[#ffb300]",
    tagline: "Ansioso no cotidiano, absurdamente letal no instante em que o corpo decide por ele.",
    story: [
      { level: 0, text: "Zenitsu parece alivio comico, mas a serie usa esse contraste para fazer seus momentos de brilho baterem ainda mais forte." }
    ],
    personality: "Medroso, ruidoso e intensamente leal.",
    powers: ["Respiracao do Trovao", "Velocidade explosiva"],
    relationSlugs: ["tanjiro-zenitsu"]
  }
];
