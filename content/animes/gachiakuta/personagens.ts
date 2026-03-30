import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "rudo",
    name: "Rudo",
    role: "Protagonista",
    spoilerLevel: 0,
    avatarGradient: "from-[#ff8b40] to-[#2b1000]",
    tagline: "Raiva, instinto de sobrevivência e a sensação de que o mundo inteiro tentou jogá-lo fora cedo demais.",
    story: [
      {
        level: 0,
        text:
          "Rudo começa como alguém marcado pelo descarte, pela marginalização e por uma revolta que não cabe em pose heroica limpa."
      },
      {
        level: 1,
        text:
          "Quando ele entra no submundo, a obra usa o corpo e a sucata ao redor para mostrar que sua sobrevivência vai depender de adaptação brutal."
      }
    ],
    personality:
      "Impulsivo, ferido e muito visceral. Ele parece explodir fácil, mas isso faz parte do que deixa o personagem tão vivo.",
    powers: ["Uso de objeto vital", "Combate improvisado", "Instinto extremo"],
    relationSlugs: ["rudo-enjin", "rudo-chiwa"]
  },
  {
    slug: "enjin",
    name: "Enjin",
    role: "Limpador",
    spoilerLevel: 0,
    avatarGradient: "from-[#f5c66b] to-[#ff6b00]",
    tagline: "Aquele tipo de figura que entra em cena como quem já entendeu todas as regras antes de você.",
    story: [
      {
        level: 0,
        text:
          "Enjin representa o lado mais funcional do submundo: ele entende o ambiente, lê ameaça rápido e dá forma à sobrevivência."
      }
    ],
    personality:
      "Calmo, afiado e seguro. Ele tem energia de veterano que não precisa gritar para dominar a cena.",
    powers: ["Técnicas de limpeza", "Leitura de risco"],
    relationSlugs: ["rudo-enjin"]
  },
  {
    slug: "chiwa",
    name: "Chiwa",
    role: "Apoio do grupo",
    spoilerLevel: 1,
    avatarGradient: "from-[#ffd8ba] to-[#ff7a2f]",
    tagline: "Ajuda a dar ritmo humano a um universo que poderia ser só agressão visual o tempo todo.",
    story: [
      {
        level: 1,
        text:
          "Chiwa ajuda a equilibrar tensão, convivência e leitura social dentro do grupo dos Limpadores."
      }
    ],
    personality:
      "Observadora, firme e muito mais importante para a coesão do grupo do que parece num primeiro olhar.",
    powers: ["Suporte tático"],
    relationSlugs: ["rudo-chiwa"]
  }
];
