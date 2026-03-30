import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "denji",
    name: "Denji",
    aliases: ["Denji"],
    role: "Protagonista e Chainsaw Man",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffd36a] to-[#ff6b00]",
    tagline: "Um garoto tao acostumado a viver mal que qualquer migalha de afeto parece milagre.",
    story: [
      { level: 0, text: "Denji e escrito pela falta. Falta comida, falta dinheiro, falta familia, falta horizonte. Isso faz seus desejos pequenos virarem a parte mais triste da obra." },
      { level: 1, text: "Depois do pacto com Pochita, Denji entra num sistema novo, mas continua vulneravel a manipulacao porque ainda quer ser querido por alguem." }
    ],
    personality: "Instintivo, carente e muito mais tragico do que a bagunca visual faz parecer.",
    powers: ["Forma Chainsaw", "Regeneracao com sangue", "Combate brutal"],
    relationSlugs: ["denji-makima", "denji-power", "denji-aki"]
  },
  {
    slug: "makima",
    name: "Makima",
    aliases: ["Makima"],
    role: "Figura de autoridade",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffb1a8] to-[#c2410c]",
    tagline: "A voz baixa mais perigosa de Chainsaw Man. Controle nunca precisou gritar nela.",
    story: [
      { level: 0, text: "Makima entra como promessa de acolhimento e vira muito rapido a presenca mais inquietante do elenco principal." }
    ],
    personality: "Calma, sedutora e completamente controladora.",
    powers: ["Autoridade opressiva", "Manipulacao psicologica", "Poder ligado a dominio"],
    relationSlugs: ["denji-makima"]
  },
  {
    slug: "power",
    name: "Power",
    aliases: ["Power"],
    role: "Fiend e caos da casa",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffb4d2] to-[#e11d48]",
    tagline: "Barulhenta, egoista e estranhamente essencial para dar forma de familia ao caos.",
    story: [
      { level: 0, text: "Power parece so descontrole, mas vai virando uma das pecas emocionais mais importantes do convivio com Denji e Aki." }
    ],
    personality: "Egocentrica, divertida e mais afetiva do que admite.",
    powers: ["Manipulacao de sangue", "Ferocidade fiend"],
    relationSlugs: ["denji-power", "power-aki"]
  },
  {
    slug: "aki-hayakawa",
    name: "Aki Hayakawa",
    aliases: ["Aki"],
    role: "Devil hunter e ancora tragica",
    spoilerLevel: 0,
    avatarGradient: "from-[#cbd5e1] to-[#334155]",
    tagline: "Aki e o adulto jovem que parece estruturado ate voce perceber o quanto ele vive sustentado por perda e raiva.",
    story: [
      { level: 0, text: "Aki segura a casa, a missao e parte do emocional do grupo, mas vive empurrado por trauma antigo e uma necessidade quase suicida de resolver contas." }
    ],
    personality: "Serio, responsavel e profundamente ferido.",
    powers: ["Contrato com demonios", "Espada e estrategia"],
    relationSlugs: ["denji-aki", "power-aki"]
  }
];
