import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "sunraku",
    name: "Sunraku",
    aliases: ["Rakuro", "Sunraku"],
    role: "Protagonista e jogador viciado em desafio",
    spoilerLevel: 0,
    avatarGradient: "from-[#7dd3fc] to-[#0f766e]",
    tagline: "O cara que virou especialista em jogo ruim e agora finalmente encontrou um mundo que recompensa isso.",
    story: [
      { level: 0, text: "Sunraku e divertido porque ele gosta mesmo de jogar. A serie constrói muito da sua energia a partir desse prazer genuino em explorar sistema." },
      { level: 1, text: "Quando encontra conteudo raro e boss de elite, ele nao muda de personalidade; ele so ganha um mapa maior para a mesma fome de desafio." }
    ],
    personality: "Curioso, persistente e absurdamente ligado em leitura de jogo.",
    powers: ["Leitura de padrao", "Adaptacao em combate", "Instinto de gamer hardcore"],
    relationSlugs: ["sunraku-pencilgon", "sunraku-oisea"]
  },
  {
    slug: "arthur-pencilgon",
    name: "Arthur Pencilgon",
    aliases: ["Pencilgon", "Arthur"],
    role: "Aliada e jogadora de elite",
    spoilerLevel: 1,
    avatarGradient: "from-[#e9d5ff] to-[#7c3aed]",
    tagline: "Carisma de veterana perigosa e cerebro suficiente para transformar estrategia em arma.",
    story: [{ level: 1, text: "Pencilgon ajuda a empurrar a serie para o lado mais organizado e estrategico do jogo, sem matar a energia de aventura." }],
    personality: "Confiante, afiada e boa de leitura de tabuleiro.",
    powers: ["Estrategia de raid", "Controle de grupo"],
    relationSlugs: ["sunraku-pencilgon"]
  },
  {
    slug: "oisea",
    name: "Oikatzo",
    aliases: ["Oikatzo", "Oisea"],
    role: "Aliado competitivo",
    spoilerLevel: 1,
    avatarGradient: "from-[#fde68a] to-[#f59e0b]",
    tagline: "Aquela energia de rival-amigo que faz a party render ainda mais.",
    story: [{ level: 1, text: "Oikatzo ajuda a manter o anime vivo na troca entre competicao, parceria e exibicao de habilidade." }],
    personality: "Competitivo, estiloso e divertido na medida certa.",
    powers: ["Skill de alta mobilidade", "Leitura de combate"],
    relationSlugs: ["sunraku-oisea"]
  }
];
