"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SpoilerLevelSwitch } from "@/components/layout/spoiler-level-switch";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/animes", label: "Animes" },
  { href: "/atualizacoes", label: "Atualizacoes" },
  { href: "/busca", label: "Busca" }
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [hasScrolledHome, setHasScrolledHome] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    const onScroll = () => {
      setHasScrolledHome(window.scrollY > 80);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const isVisible = !isHome || hasScrolledHome;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-ember/15 bg-[rgba(255,252,247,0.92)] backdrop-blur-xl transition duration-300",
          isVisible ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link className="min-w-0 flex items-center gap-3" href="/">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden sm:h-[4.5rem] sm:w-[4.5rem]">
              <Image
                alt="Logo Otaku Scope"
                className="object-contain"
                fill
                priority
                sizes="(max-width: 640px) 64px, 72px"
                src="/otakuscope.png"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-base tracking-[0.14em] text-ink sm:text-lg sm:tracking-[0.18em]">Otaku Scope</p>
              <p className="truncate text-[10px] font-semibold uppercase tracking-[0.24em] text-ember/80 sm:text-[11px] sm:tracking-[0.32em]">
                mapa vivo de animes
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                className={cn(
                  "stamp-cut border border-transparent px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-ink/65 transition duration-200 hover:border-ember/35 hover:bg-white hover:text-ember",
                  pathname === item.href && "border-ember/50 bg-white text-ember shadow-stamp"
                )}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <SpoilerLevelSwitch />
          </div>

          <button
            aria-expanded={isMobileMenuOpen}
            aria-label="Abrir menu"
            className="stamp-cut flex h-12 w-12 shrink-0 items-center justify-center border border-ember/20 bg-white text-[1.35rem] text-ink shadow-[0_10px_24px_rgba(26,10,0,0.08)] transition duration-200 hover:border-ember/40 hover:text-ember md:hidden"
            onClick={() => setIsMobileMenuOpen((current) => !current)}
            type="button"
          >
            {isMobileMenuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#1a0a00]/38 backdrop-blur-sm transition duration-200 md:hidden",
          isMobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <aside
        className={cn(
          "fixed inset-y-0 right-0 z-[60] flex w-[min(90vw,360px)] flex-col gap-6 border-l border-ember/15 bg-[rgba(255,252,247,0.98)] px-5 pb-6 pt-6 shadow-[0_20px_60px_rgba(26,10,0,0.18)] transition duration-300 md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="editorial-number text-[10px] uppercase text-ink/42">Navegacao</p>
            <p className="text-lg tracking-[0.05em] text-ink">Menu do Otaku Scope</p>
          </div>
          <button
            aria-label="Fechar menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ember/15 bg-white text-xl text-ink transition duration-200 hover:border-ember/35 hover:text-ember"
            onClick={() => setIsMobileMenuOpen(false)}
            type="button"
          >
            ×
          </button>
        </div>

        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              className={cn(
                "stamp-cut border border-transparent px-4 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-ink/72 transition duration-200 hover:border-ember/35 hover:bg-white hover:text-ember",
                pathname === item.href && "border-ember/50 bg-white text-ember shadow-stamp"
              )}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="space-y-3">
          <p className="editorial-number text-xs uppercase text-ink/45">Spoiler Switch</p>
          <SpoilerLevelSwitch />
        </div>
      </aside>
    </>
  );
}
