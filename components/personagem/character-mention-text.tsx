"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Character } from "@/content/tipos";

type MentionMatch = {
  character: Character;
  label: string;
  start: number;
  end: number;
};

type OverlayPosition = {
  left: number;
  top: number;
  width: number;
};

export function CharacterMentionText({
  text,
  characters,
  className,
  excludedCharacterSlugs = []
}: {
  text: string;
  characters: Character[];
  className?: string;
  excludedCharacterSlugs?: string[];
}) {
  const filteredCharacters = characters.filter((character) => !excludedCharacterSlugs.includes(character.slug));
  const parts = splitTextWithCharacterMentions(text, filteredCharacters);

  return (
    <span className={className}>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <span key={`${part}-${index}`}>{part}</span>
        ) : (
          <CharacterMention key={`${part.character.slug}-${part.start}-${index}`} character={part.character} label={part.label} />
        )
      )}
    </span>
  );
}

function CharacterMention({ character, label }: { character: Character; label: string }) {
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [position, setPosition] = useState<OverlayPosition | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: none), (pointer: coarse)");

    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isOpen || isMobile) {
      return;
    }

    const updatePosition = () => {
      const element = triggerRef.current;

      if (!element) {
        return;
      }

      const rect = element.getBoundingClientRect();
      const width = Math.min(320, Math.max(window.innerWidth - 32, 240));
      const left = Math.min(
        Math.max(rect.left + rect.width / 2 - width / 2, 16),
        window.innerWidth - width - 16
      );
      const top = Math.max(rect.top - 12, 16);

      setPosition({
        left,
        top,
        width
      });
    };

    updatePosition();
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);

    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, isMobile]);

  useEffect(() => {
    if (!isOpen || !isMobile) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, isMobile]);

  return (
    <>
      <span
        aria-label={`Ver resumo de ${character.name}`}
        ref={triggerRef}
        className="inline cursor-help font-semibold text-ember underline decoration-ember/35 underline-offset-4 transition hover:text-ink"
        onBlur={() => {
          if (!isMobile) {
            setIsOpen(false);
          }
        }}
        onClick={() => {
          if (isMobile) {
            setIsOpen(true);
          }
        }}
        onFocus={() => {
          if (!isMobile) {
            setIsOpen(true);
          }
        }}
        onMouseEnter={() => {
          if (!isMobile) {
            setIsOpen(true);
          }
        }}
        onMouseLeave={() => {
          if (!isMobile) {
            setIsOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsOpen((current) => !current);
          }

          if (event.key === "Escape") {
            setIsOpen(false);
          }
        }}
        role="button"
        tabIndex={0}
      >
        {label}
      </span>

      {isOpen ? createPortal(<MentionOverlay character={character} isMobile={isMobile} onClose={() => setIsOpen(false)} position={position} />, document.body) : null}
    </>
  );
}

function MentionOverlay({
  character,
  isMobile,
  position,
  onClose
}: {
  character: Character;
  isMobile: boolean;
  position: OverlayPosition | null;
  onClose: () => void;
}) {
  if (isMobile) {
    return (
      <div className="fixed inset-0 z-[220] flex items-end bg-[#1a0a00]/38 p-3 backdrop-blur-sm sm:items-center sm:justify-center" onClick={onClose}>
        <div
          className="panel relative w-full overflow-hidden border border-ember/18 bg-white p-0 shadow-[0_24px_60px_rgba(26,10,0,0.22)] sm:max-w-sm"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            aria-label={`Fechar informações de ${character.name}`}
            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ember/18 bg-white/92 text-lg text-ink"
            onClick={onClose}
            type="button"
          >
            ×
          </button>
          <MentionCard character={character} />
        </div>
      </div>
    );
  }

  if (!position) {
    return null;
  }

  return (
    <div
      className="pointer-events-none fixed z-[220]"
      style={{
        left: position.left,
        top: position.top,
        width: position.width,
        transform: "translateY(-100%)"
      }}
    >
      <div className="panel overflow-hidden border border-ember/18 bg-white p-0 shadow-[0_24px_60px_rgba(26,10,0,0.22)]">
        <MentionCard character={character} />
      </div>
    </div>
  );
}

function MentionCard({ character }: { character: Character }) {
  return (
    <>
      <div className={`relative h-28 bg-gradient-to-br ${character.avatarGradient}`}>
        {character.imageSrc ? (
          <Image
            alt={`Imagem de ${character.name}`}
            className="object-cover"
            fill
            quality={90}
            sizes="320px"
            src={character.imageSrc}
          />
        ) : null}
      </div>
      <div className="space-y-2 p-4 text-left">
        <p className="editorial-number text-[10px] uppercase text-ink/42">{character.role}</p>
        <p className="text-lg leading-tight text-ink">{character.name}</p>
        <p className="text-sm leading-7 text-ink/66">{character.tagline}</p>
      </div>
    </>
  );
}

function splitTextWithCharacterMentions(text: string, characters: Character[]) {
  const matches = findMatches(text, characters);

  if (matches.length === 0) {
    return [text];
  }

  const parts: Array<string | MentionMatch> = [];
  let cursor = 0;

  for (const match of matches) {
    if (match.start > cursor) {
      parts.push(text.slice(cursor, match.start));
    }

    parts.push(match);
    cursor = match.end;
  }

  if (cursor < text.length) {
    parts.push(text.slice(cursor));
  }

  return parts;
}

function findMatches(text: string, characters: Character[]) {
  const aliases = characters.flatMap((character) =>
    [character.name, ...(character.aliases ?? [])].map((alias) => ({
      character,
      alias
    }))
  );

  const sortedAliases = aliases.sort((left, right) => right.alias.length - left.alias.length);
  const matches: MentionMatch[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    let selected: MentionMatch | null = null;

    for (const entry of sortedAliases) {
      const slice = text.slice(cursor);
      const escapedAlias = escapeRegExp(entry.alias);
      const regex = new RegExp(`(^|[^\\p{L}\\p{N}])(${escapedAlias})(?=$|[^\\p{L}\\p{N}])`, "iu");
      const found = regex.exec(slice);

      if (!found || found.index === undefined) {
        continue;
      }

      const prefix = found[1] ?? "";
      const label = found[2] ?? entry.alias;
      const start = cursor + found.index + prefix.length;
      const end = start + label.length;

      if (!selected || start < selected.start || (start === selected.start && label.length > selected.label.length)) {
        selected = {
          character: entry.character,
          label,
          start,
          end
        };
      }

      if (selected && selected.start === cursor) {
        break;
      }
    }

    if (!selected) {
      cursor += 1;
      continue;
    }

    const overlaps = matches.some((match) => !(selected!.end <= match.start || selected!.start >= match.end));

    if (!overlaps) {
      matches.push(selected);
    }

    cursor = selected.end;
  }

  return matches.sort((left, right) => left.start - right.start);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
