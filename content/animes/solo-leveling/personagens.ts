import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "sung-jinwoo",
    name: "Sung Jinwoo",
    aliases: ["Jinwoo", "Sung"],
    role: "Protagonista e monarca das sombras",
    spoilerLevel: 0,
    avatarGradient: "from-[#9fb2ff] to-[#1f2a7a]",
    tagline: "O cara que saiu do fundo da lista e virou a pergunta mais assustadora do proprio mundo.",
    story: [
      { level: 0, text: "Jinwoo comeca fraco de verdade. Isso importa porque cada passo da ascensao dele vem de trauma, risco e um corpo ja acostumado a quase morrer." },
      { level: 1, text: "Quando o Sistema escolhe Jinwoo, a obra vira uma fantasia de crescimento brutal, mas sem esquecer o desespero que deu origem a isso." },
      { level: 2, text: "Conforme ganha sombras e influencia global, ele deixa de ser so cacador excepcional e vira figura capaz de reorganizar a guerra inteira." }
    ],
    personality: "Reservado, estrategico e cada vez mais frio quando a guerra sobe de nivel.",
    powers: ["Sistema", "Extracao de sombras", "Crescimento exponencial"],
    relationSlugs: ["jinwoo-haein", "jinwoo-gunhee", "jinwoo-igris"]
  },
  {
    slug: "cha-hae-in",
    name: "Cha Hae-In",
    aliases: ["Hae-In", "Cha"],
    role: "Cacadora rank S",
    spoilerLevel: 1,
    avatarGradient: "from-[#ffe8b8] to-[#f59e0b]",
    tagline: "Uma das poucas pessoas que olha para Jinwoo e entende que aquilo ali ja nao cabe numa sala comum.",
    story: [
      { level: 1, text: "Hae-In entra como elite de combate, mas tambem como termometro da aura incomum que Jinwoo passa a carregar." }
    ],
    personality: "Focada, elegante e muito boa em ler perigo real.",
    powers: ["Esgrima de alta velocidade", "Sensibilidade a energia magica"],
    relationSlugs: ["jinwoo-haein"]
  },
  {
    slug: "go-gunhee",
    name: "Go Gunhee",
    aliases: ["Gunhee"],
    role: "Lider da associacao",
    spoilerLevel: 1,
    avatarGradient: "from-[#e9eef9] to-[#64748b]",
    tagline: "O velho que olha para o caos e ainda tenta manter o tabuleiro inteiro de pe.",
    story: [
      { level: 1, text: "Gunhee ajuda a ancorar politicamente o mundo de Solo Leveling. Ele enxerga o peso de Jinwoo antes de muita gente." }
    ],
    personality: "Serio, experiente e movido por responsabilidade.",
    powers: ["Autoridade institucional", "Leitura de risco politico"],
    relationSlugs: ["jinwoo-gunhee"]
  },
  {
    slug: "igris",
    name: "Igris",
    aliases: ["Igris"],
    role: "Sombra de elite",
    spoilerLevel: 1,
    avatarGradient: "from-[#cbd5e1] to-[#1e293b]",
    tagline: "A sombra que marca o momento em que Jinwoo para de subir sozinho e passa a comandar um exercito.",
    story: [
      { level: 1, text: "Igris nao e so subordinado estiloso. Ele simboliza a primeira grande prova visivel de que o poder de Jinwoo esta mudando de categoria." }
    ],
    personality: "Silencioso, leal e intimidante.",
    powers: ["Combate de elite", "Lealdade total ao monarca"],
    relationSlugs: ["jinwoo-igris"]
  }
];
