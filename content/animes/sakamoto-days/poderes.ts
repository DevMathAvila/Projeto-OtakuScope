import type { Power } from "@/content/tipos";

export const powers: Power[] = [
  {
    slug: "combate-improvisado",
    name: "Combate Improvisado",
    spoilerLevel: 0,
    ownerSlugs: ["taro-sakamoto", "lu-shaotang"],
    summary:
      "Sakamoto Days transforma objetos banais e espacos comuns em arma, escudo e estrategia.",
    simpleMeaning:
      "Tudo pode virar ferramenta quando quem luta conhece o ambiente melhor do que o inimigo.",
    whyItMatters:
      "Esse estilo faz a obra parecer coreografada com humor, e nao so com força.",
    hiddenDetail:
      "A loja e o cotidiano nao sao so cenario; sao parte do sistema de acao."
  },
  {
    slug: "leitura-de-mente",
    name: "Leitura de Mente",
    spoilerLevel: 0,
    ownerSlugs: ["shin-asakura"],
    summary:
      "A habilidade do Shin transforma a leitura de intencao em vantagem de combate e tambem em modo de entender melhor quem esta ao redor.",
    simpleMeaning:
      "Nao e so poder util. E forma de navegar um mundo cheio de gente perigosa e emocionalmente truncada.",
    whyItMatters:
      "Ajuda a diferenciar Shin dentro do grupo e reforca a dinamica dele com Sakamoto.",
    hiddenDetail:
      "O poder tambem conversa com o quanto Shin precisa lidar com pensamentos e tensoes que a maioria nao ve."
  }
];
