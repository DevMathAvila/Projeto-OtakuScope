import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "caiman",
    name: "Caiman",
    aliases: ["Caiman"],
    role: "Protagonista amnesico",
    spoilerLevel: 0,
    avatarGradient: "from-[#b6d48f] to-[#355b26]",
    tagline:
      "Cabeca de lagarto, faca na mao e uma necessidade sincera de descobrir quem ele era antes do mundo virar lixo mutante.",
    story: [
      {
        level: 0,
        text:
          "Caiman e a ancora perfeita para Dorohedoro porque ele tambem esta perdido. A amnesia dele faz o publico entrar nesse mundo sem mapa pronto."
      },
      {
        level: 1,
        text:
          "Por baixo da brutalidade e da fome constante, Caiman funciona como alguem tentando montar a propria identidade no meio de um lugar que trata corpo e memoria como materia descartavel."
      }
    ],
    personality:
      "Bruto, direto e surpreendentemente simpatico. O charme dele vem de ser um tanque com energia de cara comum tentando sobreviver.",
    powers: ["Resistencia absurda", "Combate corpo a corpo", "Imunidade parcial a magia"],
    relationSlugs: ["caiman-nikaido", "caiman-en", "caiman-shin"]
  },
  {
    slug: "nikaido",
    name: "Nikaido",
    aliases: ["Nikaido"],
    role: "Parceira de Caiman",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffd19a] to-[#d17a21]",
    tagline:
      "A dona do Hungry Bug segura o caos com um sorriso torto e uma presenca que nunca parece decoracao de protagonista.",
    story: [
      {
        level: 0,
        text:
          "Nikaido nao e so apoio. Ela e metade da alma da obra. Sem ela, Dorohedoro perderia a parte mais calorosa no meio da sujeira."
      },
      {
        level: 1,
        text:
          "A historia dela tambem pesa muito porque mostra que, naquele mundo, guardar segredo e quase uma forma de sobreviver emocionalmente."
      }
    ],
    personality:
      "Firme, leal e muito boa em equilibrar carisma, forca e vulnerabilidade.",
    powers: ["Combate fisico", "Segredo ligado a magia temporal"],
    relationSlugs: ["caiman-nikaido", "nikaido-en"]
  },
  {
    slug: "en",
    name: "En",
    aliases: ["En"],
    role: "Chefe da familia En",
    spoilerLevel: 1,
    avatarGradient: "from-[#d4c3ff] to-[#6d28d9]",
    tagline:
      "En e o tipo de lider que consegue ser ridiculo, assustador e elegantemente monstruoso ao mesmo tempo.",
    story: [
      {
        level: 1,
        text:
          "En comeca como ameaca, mas vira um dos melhores exemplos do que Dorohedoro sabe fazer: transformar antagonista em figura memoravel com vida propria, humor proprio e sistema proprio."
      }
    ],
    personality:
      "Excentrico, controlador e absurdamente seguro da propria posicao.",
    powers: ["Magia de cogumelos", "Lideranca", "Controle da propria faccao"],
    relationSlugs: ["caiman-en", "nikaido-en", "en-shin", "en-noi"]
  },
  {
    slug: "shin",
    name: "Shin",
    aliases: ["Shin"],
    role: "Executador da familia En",
    spoilerLevel: 1,
    avatarGradient: "from-[#d5d8df] to-[#4b5563]",
    tagline:
      "Shin parece puro trabalho sujo, mas vira muito rapido um dos personagens mais carismaticos da obra.",
    story: [
      {
        level: 1,
        text:
          "Shin ajuda a vender o lado mais divertido da familia En. Ele e brutal, competente e ainda assim profundamente legivel como pessoa."
      }
    ],
    personality:
      "Frio no trabalho, mas muito mais humano e bem-humorado do que a primeira impressao promete.",
    powers: ["Magia de desmembramento", "Combate letal", "Execucao"],
    relationSlugs: ["caiman-shin", "en-shin", "shin-noi"]
  },
  {
    slug: "noi",
    name: "Noi",
    aliases: ["Noi"],
    role: "Curandeira e tanque da familia En",
    spoilerLevel: 1,
    avatarGradient: "from-[#ffe1ec] to-[#db2777]",
    tagline:
      "Noi entra esmagando parede e ainda assim consegue manter uma energia incrivelmente leve e divertida.",
    story: [
      {
        level: 1,
        text:
          "Noi completa o clima da familia En porque junta forca absurda, magia util e um jeito de existir que deixa as cenas mais vivas."
      }
    ],
    personality:
      "Carismatica, forte e muito parceira.",
    powers: ["Magia de cura", "Forca fisica esmagadora"],
    relationSlugs: ["en-noi", "shin-noi"]
  }
];
