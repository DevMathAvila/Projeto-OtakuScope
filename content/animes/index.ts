import type { AnimeContent } from "@/content/tipos";
import { chainsawManContent } from "./chainsaw-man/all";
import { demonSlayerContent } from "./demon-slayer/all";
import { dorohedoroContent } from "./dorohedoro/all";
import { gachiakutaContent } from "./gachiakuta/all";
import { hellsParadiseContent } from "./hells-paradise/all";
import { jujutsuKaisenContent } from "./jujutsu-kaisen/all";
import { sakamotoDaysContent } from "./sakamoto-days/all";
import { shangriLaFrontierContent } from "./shangri-la-frontier/all";
import { soloLevelingContent } from "./solo-leveling/all";

export const animeCollection: Record<string, AnimeContent> = {
  [jujutsuKaisenContent.meta.slug]: jujutsuKaisenContent,
  [demonSlayerContent.meta.slug]: demonSlayerContent,
  [soloLevelingContent.meta.slug]: soloLevelingContent,
  [chainsawManContent.meta.slug]: chainsawManContent,
  [dorohedoroContent.meta.slug]: dorohedoroContent,
  [sakamotoDaysContent.meta.slug]: sakamotoDaysContent,
  [shangriLaFrontierContent.meta.slug]: shangriLaFrontierContent,
  [gachiakutaContent.meta.slug]: gachiakutaContent,
  [hellsParadiseContent.meta.slug]: hellsParadiseContent
};

export const animeList = Object.values(animeCollection);
