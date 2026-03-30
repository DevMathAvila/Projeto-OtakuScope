"use client";

import { SpoilerLevelProvider } from "@/hooks/useSpoilerLevel";

export function SpoilerProvider({ children }: { children: React.ReactNode }) {
  return <SpoilerLevelProvider>{children}</SpoilerLevelProvider>;
}
