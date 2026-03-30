"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "otaku-scope-welcome-popup-session";

export function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const alreadySeen = window.sessionStorage.getItem(STORAGE_KEY);
    let timeoutId: number | null = null;

    if (!alreadySeen) {
      timeoutId = window.setTimeout(() => {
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
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closePopup = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, "seen");
    }

    setIsOpen(false);
  };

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
          "stamp-cut relative w-full max-w-xl border border-ember/20 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(255,247,240,0.98))] p-6 shadow-[0_24px_80px_rgba(26,10,0,0.22)] transition duration-300 sm:p-8",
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
          <div className="space-y-3">
            <span className="inline-flex rounded-full border border-ember/20 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-ember">
              Bem-vindo ao Otaku Scope
            </span>
            <h2 className="text-3xl tracking-[0.06em] text-ink sm:text-4xl">
              O mapa ainda está em construção, mas já dá para sentir o clima.
            </h2>
          </div>

          <div className="space-y-3 text-sm leading-7 text-ink/72 sm:text-base">
            <p>
              O Otaku Scope está sendo desenvolvido para transformar universos anime
              complexos em uma navegação clara, viva e muito mais gostosa de explorar.
            </p>
            <p>
              Algumas áreas ainda estão sendo refinadas, novos animes seguem entrando e
              a experiência vai continuar evoluindo semana após semana.
            </p>
            <p>
              Desenvolvimento completo por <span className="font-semibold text-ember">Blackmat</span>.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              className="stamp-cut border border-ember bg-ember px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#ff5a00]"
              onClick={closePopup}
              type="button"
            >
              Entrar no site
            </button>
            <button
              className="stamp-cut border border-ember/20 bg-white px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-ink/72 transition duration-200 hover:border-ember/35 hover:text-ember"
              onClick={closePopup}
              type="button"
            >
              Continuar explorando
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
