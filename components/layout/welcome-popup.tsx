"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getLatestAnnouncementsByCategory } from "@/lib/updates";
import { cn } from "@/lib/utils";
import type { Announcement } from "@/content/tipos";

const STORAGE_KEY = "otaku-scope-seen-announcements";
const allAnnouncements = getLatestAnnouncementsByCategory();

export function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visibleAnnouncements, setVisibleAnnouncements] = useState<Announcement[]>([]);

  const closePopup = useCallback(() => {
    if (typeof window !== "undefined" && visibleAnnouncements.length > 0) {
      const rawSeenIds = window.localStorage.getItem(STORAGE_KEY);
      const seenIds = new Set(rawSeenIds ? (JSON.parse(rawSeenIds) as string[]) : []);

      for (const item of visibleAnnouncements) {
        seenIds.add(item.id);
      }

      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(seenIds)));
    }

    setIsOpen(false);
  }, [visibleAnnouncements]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const rawSeenIds = window.localStorage.getItem(STORAGE_KEY);
    const seenIds = rawSeenIds ? (JSON.parse(rawSeenIds) as string[]) : [];
    const unseen = allAnnouncements.filter((item) => !seenIds.includes(item.id));
    let timeoutId: number | null = null;

    if (unseen.length > 0) {
      timeoutId = window.setTimeout(() => {
        setVisibleAnnouncements(unseen);
        setActiveId(unseen[0]?.id ?? null);
        setIsOpen(true);
      }, 80);
    }

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePopup();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [closePopup, isOpen]);

  const activeAnnouncement = useMemo(
    () => visibleAnnouncements.find((item) => item.id === activeId) ?? visibleAnnouncements[0] ?? null,
    [activeId, visibleAnnouncements]
  );

  if (!activeAnnouncement) {
    return null;
  }

  return (
    <div
      aria-hidden={!isOpen}
      className={cn(
        "fixed inset-0 z-[90] flex items-center justify-center bg-[#1a0a00]/50 px-4 backdrop-blur-sm transition duration-300",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      onClick={closePopup}
    >
      <div
        aria-modal="true"
        className={cn(
          "stamp-cut relative w-full max-w-2xl border border-ember/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(255,247,240,0.98))] p-6 shadow-[0_24px_80px_rgba(26,10,0,0.22)] transition duration-300 sm:p-8",
          isOpen ? "translate-y-0 scale-100" : "translate-y-4 scale-[0.98]"
        )}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <button
          aria-label="Fechar aviso"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-ember/15 bg-white text-lg text-ink/70 transition hover:border-ember/35 hover:text-ember"
          onClick={closePopup}
          type="button"
        >
          ×
        </button>

        <div className="space-y-5 pr-10">
          {visibleAnnouncements.length > 1 ? (
            <div className="flex flex-wrap gap-2">
              {visibleAnnouncements.map((item) => (
                <button
                  key={item.id}
                  className={cn(
                    "stamp-cut border px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition",
                    item.id === activeAnnouncement.id
                      ? "border-ember bg-ember text-white shadow-stamp"
                      : "border-ember/20 bg-white text-ink/70 hover:border-ember/35 hover:text-ember"
                  )}
                  onClick={() => setActiveId(item.id)}
                  type="button"
                >
                  {item.eyebrow}
                </button>
              ))}
            </div>
          ) : null}

          <div className="space-y-3">
            <span className="inline-flex rounded-full border border-ember/20 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
              {activeAnnouncement.eyebrow}
            </span>
            <h2 className="text-3xl tracking-[0.06em] text-ink sm:text-4xl">{activeAnnouncement.title}</h2>
          </div>

          <div className="space-y-3 text-sm leading-7 text-ink/72 sm:text-base">
            <p>{activeAnnouncement.summary}</p>
            <p>{activeAnnouncement.content}</p>
            <p>
              Desenvolvimento completo por <span className="font-semibold text-ember">Blackmat</span>.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            {activeAnnouncement.href ? (
              <Link
                className="stamp-cut inline-flex items-center justify-center border border-ember bg-ember px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff5a00]"
                href={activeAnnouncement.href}
                onClick={closePopup}
              >
                {activeAnnouncement.ctaLabel ?? "Abrir novidade"}
              </Link>
            ) : null}
            <button
              className="stamp-cut border border-ember/20 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-ink/72 transition duration-200 hover:border-ember/35 hover:text-ember"
              onClick={closePopup}
              type="button"
            >
              Nao quero ver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
