import type { Character } from "@/content/tipos";

export const characters: Character[] = [
  {
    slug: "taro-sakamoto",
    name: "Taro Sakamoto",
    aliases: ["Sakamoto", "Taro"],
    role: "Protagonista e ex-assassino lendario",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffe1a8] to-[#b45309]",
    tagline:
      "O homem mais temido do submundo agora quer paz, familia e caixa registradora funcionando no fim do dia.",
    story: [
      {
        level: 0,
        text:
          "Sakamoto era lenda viva entre assassinos, mas abandona tudo depois de se apaixonar. A grande sacada da obra e que isso nao apaga quem ele foi; so muda o que ele quer proteger."
      },
      {
        level: 1,
        text:
          "A partir do momento em que o passado comeca a voltar, o anime mostra que a verdadeira forca do personagem nao e so habilidade de matar. E a decisao obstinada de nunca permitir que a violencia alcance a familia."
      }
    ],
    personality:
      "Calmo, absurdamente eficiente e muito mais gentil do que a reputacao antiga faria imaginar.",
    powers: ["Combate improvisado genial", "Leitura espacial", "Reflexos de assassino de elite"],
    relationSlugs: ["sakamoto-shin", "sakamoto-aoi", "sakamoto-lu"]
  },
  {
    slug: "shin-asakura",
    name: "Shin Asakura",
    aliases: ["Shin"],
    role: "Aliado e leitor de mente",
    spoilerLevel: 0,
    avatarGradient: "from-[#f3e8ff] to-[#7c3aed]",
    tagline:
      "Shin entra achando que esta so reencontrando uma lenda e acaba tropeçando numa familia torta que faz ele crescer junto.",
    story: [
      {
        level: 0,
        text:
          "Shin era ligado ao passado de assassino do Sakamoto, mas vira muito mais importante quando passa a conviver com a versao domestica e humana daquele mito."
      },
      {
        level: 1,
        text:
          "A habilidade de ler mentes ajuda no combate, claro, mas o que realmente faz Shin funcionar e a maneira como ele reage ao contraste entre violencia e afeto dentro da loja."
      }
    ],
    personality:
      "Agitado, leal e cada vez mais envolvido na protecao do novo nucleo do Sakamoto.",
    powers: ["Leitura de mente", "Combate rapido", "Adaptação de campo"],
    relationSlugs: ["sakamoto-shin", "shin-lu"]
  },
  {
    slug: "lu-shaotang",
    name: "Lu Shaotang",
    aliases: ["Lu"],
    role: "Aliada do grupo",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffd7d7] to-[#ef4444]",
    tagline:
      "Lu ajuda a puxar a serie para um caos mais vivo, misturando energia de rua, humor e sobrevivencia.",
    story: [
      {
        level: 0,
        text:
          "Lu entra como mais um nome arrastado pela bagunca do submundo, mas encontra na loja do Sakamoto um espaco que tambem vira base para seguir em frente."
      }
    ],
    personality:
      "Impulsiva, divertida e muito util quando a situacao exige mover o grupo na marra.",
    powers: ["Combate corporal", "Improviso", "Resistencia de rua"],
    relationSlugs: ["sakamoto-lu", "shin-lu"]
  },
  {
    slug: "aoi-sakamoto",
    name: "Aoi Sakamoto",
    aliases: ["Aoi"],
    role: "Esposa de Sakamoto",
    spoilerLevel: 0,
    avatarGradient: "from-[#ffe7c7] to-[#d97706]",
    tagline:
      "Aoi e a razao pela qual a lenda desistiu do sangue e escolheu uma vida comum sem parecer pequena.",
    story: [
      {
        level: 0,
        text:
          "Aoi e essencial porque da ao anime sua regra moral. Nao se trata so de romance; se trata do ponto que reorganiza a vida inteira do Sakamoto."
      }
    ],
    personality:
      "Firme, calorosa e muito mais central para a historia do que um olhar rapido poderia sugerir.",
    powers: ["Presenca moral", "Equilibrio domestico", "Forca de limite"],
    relationSlugs: ["sakamoto-aoi"]
  }
];
