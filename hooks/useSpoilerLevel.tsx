"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import type { SpoilerLevel } from "@/content/tipos";

type SpoilerContextValue = {
  spoilerLevel: SpoilerLevel;
  setSpoilerLevel: (value: SpoilerLevel) => void;
};

const SpoilerContext = createContext<SpoilerContextValue | null>(null);
const STORAGE_KEY = "otaku-scope:spoiler-level";
const EVENT_NAME = "otaku-scope:spoiler-change";

function parseSpoilerLevel(rawValue: string | null): SpoilerLevel {
  const parsed = Number(rawValue);
  return [0, 1, 2, 3].includes(parsed) ? (parsed as SpoilerLevel) : 1;
}

function getSnapshot() {
  if (typeof window === "undefined") {
    return 1 as SpoilerLevel;
  }

  return parseSpoilerLevel(window.localStorage.getItem(STORAGE_KEY));
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handler = () => onStoreChange();

  window.addEventListener("storage", handler);
  window.addEventListener(EVENT_NAME, handler);

  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(EVENT_NAME, handler);
  };
}

export function SpoilerLevelProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const spoilerLevel = useSyncExternalStore<SpoilerLevel>(subscribe, getSnapshot, () => 1 as SpoilerLevel);

  const setSpoilerLevel = (value: SpoilerLevel) => {
    window.localStorage.setItem(STORAGE_KEY, String(value));
    window.dispatchEvent(new Event(EVENT_NAME));
  };

  const value = useMemo(
    () => ({
      spoilerLevel,
      setSpoilerLevel
    }),
    [spoilerLevel]
  );

  return <SpoilerContext.Provider value={value}>{children}</SpoilerContext.Provider>;
}

export function useSpoilerLevel() {
  const context = useContext(SpoilerContext);

  if (!context) {
    throw new Error("useSpoilerLevel must be used inside SpoilerLevelProvider");
  }

  return context;
}
