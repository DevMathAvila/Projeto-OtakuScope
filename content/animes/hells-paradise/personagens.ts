import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "gabimaru",
    name: "Gabimaru",
    role: "Protagonista",
    spoilerLevel: 0,
    avatarGradient: "from-[#ff8a4c] to-[#4a1f14]",
    tagline: "Um assassino treinado para não sentir, tentando entender por que ainda quer voltar para casa.",
    story: [
      {
        level: 0,
        text:
          "Gabimaru entra na história com fama de monstro, mas a obra faz questão de mostrar logo que existe desgaste, apego e conflito dentro dele."
      },
      {
        level: 1,
        text:
          "Quanto mais a ilha pressiona, mais o personagem precisa equilibrar brutalidade e humanidade."
      }
    ],
    personality:
      "Contido, letal e muito mais emocional do que sua postura inicial deixa parecer.",
    powers: ["Ninjutsu", "Combate corpo a corpo", "Resistencia absurda"],
    relationSlugs: ["gabimaru-sagiri"]
  },
  {
    slug: "sagiri",
    name: "Sagiri",
    role: "Executora",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffd7c2] to-[#ff6b00]",
    tagline: "Carrega disciplina, culpa e uma presença que segura a história sempre que o caos ameaça tomar tudo.",
    story: [
      {
        level: 0,
        text:
          "Sagiri entra como a ponte entre ordem e violência. Sua presença impede que a trama vire só matança bonita."
      }
    ],
    personality:
      "Serena, ética e firme. Ela traz peso moral para uma obra cheia de corpos, monstros e decisões rápidas.",
    powers: ["Espada", "Leitura de combate"],
    relationSlugs: ["gabimaru-sagiri", "sagiri-yuzuriha"]
  },
  {
    slug: "yuzuriha",
    name: "Yuzuriha",
    role: "Criminosa sobrevivente",
    spoilerLevel: 1,
    avatarGradient: "from-[#fff0e0] to-[#ff8a4c]",
    tagline: "Leve na superfície, perigosamente adaptável por baixo.",
    story: [
      {
        level: 1,
        text:
          "Yuzuriha traz mobilidade, leitura prática e aquele tipo de energia que impede a obra de ficar previsível."
      }
    ],
    personality:
      "Inteligente, provocadora e muito mais estratégica do que gosta de admitir.",
    powers: ["Movimentacao furtiva", "Sobrevivencia", "Engano"],
    relationSlugs: ["sagiri-yuzuriha"]
  }
];
