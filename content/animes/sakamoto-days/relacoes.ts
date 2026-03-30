import type { Relation } from "@/content/tipos";

export const relations: Relation[] = [
  {
    slug: "sakamoto-shin",
    from: "taro-sakamoto",
    to: "shin-asakura",
    type: "aliado",
    spoilerLevel: 0,
    summary:
      "Shin ajuda a ligar o passado letal do Sakamoto ao presente mais humano da loja."
  },
  {
    slug: "sakamoto-aoi",
    from: "taro-sakamoto",
    to: "aoi-sakamoto",
    type: "familia",
    spoilerLevel: 0,
    summary:
      "Aoi e o centro moral do personagem. E por ela e pela familia que Sakamoto decide abandonar a vida de assassino."
  },
  {
    slug: "sakamoto-lu",
    from: "taro-sakamoto",
    to: "lu-shaotang",
    type: "aliado",
    spoilerLevel: 0,
    summary:
      "Lu amplia o nucleo da loja e ajuda a transformar o cotidiano em base de combate e convivencia."
  },
  {
    slug: "shin-lu",
    from: "shin-asakura",
    to: "lu-shaotang",
    type: "time",
    spoilerLevel: 0,
    summary:
      "A dupla segura boa parte do ritmo caotico e divertido que cerca o Sakamoto."
  }
];
