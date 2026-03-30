"use client";

import { useState } from "react";
import type { Character } from "@/content/tipos";

export function usePersonagem(personagens: Character[]) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const selectedCharacter =
    personagens.find((personagem) => personagem.slug === selectedSlug) ?? null;

  return {
    selectedCharacter,
    setSelectedSlug
  };
}
