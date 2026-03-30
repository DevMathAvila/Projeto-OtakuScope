"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { HomeBanner } from "@/content/tipos";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function HomeBannerCarousel({ banners }: { banners: HomeBanner[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const activeBanner = useMemo(() => banners[activeIndex], [activeIndex, banners]);

  const goTo = (index: number) => {
    const total = banners.length;
    const normalized = (index + total) % total;
    setActiveIndex(normalized);
  };

  const goNext = () => goTo(activeIndex + 1);
  const goPrev = () => goTo(activeIndex - 1);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        goNext();
      }

      if (event.key === "ArrowLeft") {
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setIsCompact(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);

    return () => {
      mediaQuery.removeEventListener("change", update);
    };
  }, []);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(event.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const endX = event.changedTouches[0]?.clientX ?? null;

    if (touchStartX === null || endX === null) {
      return;
    }

    const delta = touchStartX - endX;

    if (Math.abs(delta) < 40) {
      setTouchStartX(null);
      return;
    }

    if (delta > 0) {
      goNext();
    } else {
      goPrev();
    }

    setTouchStartX(null);
  };

  return (
    <section
      className="relative isolate h-[100dvh] min-h-[100dvh] w-screen overflow-hidden bg-white [margin-left:calc(50%-50vw)]"
      onTouchEnd={handleTouchEnd}
      onTouchStart={handleTouchStart}
    >
      <button
        aria-label="Ver banner anterior"
        className="absolute inset-y-0 left-0 z-[1] w-1/2 bg-transparent"
        onClick={goPrev}
        type="button"
      />
      <button
        aria-label="Ver próximo banner"
        className="absolute inset-y-0 right-0 z-[1] w-1/2 bg-transparent"
        onClick={goNext}
        type="button"
      />

      <div className="absolute inset-0">
        {banners.map((banner, index) => {
          const bannerImageSrc = isCompact ? banner.imageSrcMobile ?? banner.imageSrc : banner.imageSrc;
          const imagePosition = isCompact
            ? banner.imagePositionMobile ?? banner.imagePosition ?? "center center"
            : banner.imagePosition ?? "center center";

          return (
            <Image
              key={`${banner.slug}-${isCompact ? "mobile" : "desktop"}`}
              alt={banner.imageAlt}
              className={`object-cover transition-opacity duration-300 ${
                activeIndex === index ? "opacity-100" : "opacity-0"
              }`}
              fill
              priority={index === 0}
              sizes="100vw"
              quality={95}
              src={bannerImageSrc}
              style={{ objectPosition: imagePosition }}
            />
          );
        })}
      </div>
      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-55 mix-blend-multiply", activeBanner.gradient)} />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(26,10,0,0.86)_0%,_rgba(26,10,0,0.68)_34%,_rgba(26,10,0,0.22)_64%,_rgba(26,10,0,0.34)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(26,10,0,0.16)_0%,_rgba(26,10,0,0.26)_48%,_rgba(26,10,0,0.62)_100%)]" />
      <div className="absolute inset-0 bg-grid-fade grid-fade opacity-10" />

      <div className="relative z-[3] mx-auto flex min-h-[100dvh] max-w-7xl flex-col justify-end px-3 pb-6 pt-20 sm:px-5 sm:pb-12 sm:pt-24 lg:px-6 lg:pb-20 lg:pt-28">
        <div className="pointer-events-auto max-w-3xl space-y-4 rounded-[24px] bg-[linear-gradient(180deg,_rgba(26,10,0,0.16)_0%,_rgba(26,10,0,0.34)_100%)] p-4 shadow-[0_14px_38px_rgba(0,0,0,0.18)] sm:space-y-5 sm:rounded-[32px] sm:p-6">
          <Badge className="border-white/65 bg-white text-[#ff5a00] shadow-none">Destaque da semana</Badge>
          <div className="space-y-4">
            <p className="editorial-number inline-block rounded-full border border-white/35 bg-[rgba(255,255,255,0.14)] px-3 py-1 text-xs uppercase text-white/95 shadow-[0_8px_26px_rgba(0,0,0,0.22)] drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
              Otaku Scope Selection
            </p>
            <h1 className="max-w-4xl text-[2.2rem] leading-[0.94] tracking-[0.05em] text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.32)] sm:text-6xl lg:text-8xl">
              {activeBanner.title}
            </h1>
            <p className="max-w-2xl text-sm leading-7 font-medium text-white/95 drop-shadow-[0_6px_20px_rgba(0,0,0,0.38)] sm:text-lg sm:leading-8">
              {activeBanner.subtitle}
            </p>
            <p className="max-w-2xl text-sm leading-7 text-white/90 drop-shadow-[0_6px_20px_rgba(0,0,0,0.38)] sm:text-base sm:leading-8">
              {activeBanner.synopsis}
            </p>
          </div>

          <Link
            className="stamp-cut inline-flex w-fit items-center border border-ember/80 bg-ember px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white transition duration-200 hover:-translate-y-0.5 hover:shadow-glow"
            href={activeBanner.ctaHref}
          >
            {activeBanner.ctaLabel}
          </Link>
        </div>

        <div className="pointer-events-auto mt-6 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {banners.map((banner, index) => (
              <button
                key={banner.slug}
                aria-label={`Ir para banner ${banner.title}`}
                className={cn(
                  "h-3 w-3 rounded-full border transition duration-200",
                  activeIndex === index
                    ? "scale-125 border-ember bg-ember"
                    : "border-white/45 bg-white/40 hover:border-white hover:bg-white/70"
                )}
                onClick={() => goTo(index)}
                type="button"
              />
            ))}
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto">
            <button
              aria-label="Banner anterior"
              className="stamp-cut border border-white/35 bg-white/12 px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-200 hover:-translate-y-0.5 hover:border-ember/70 hover:bg-white/18"
              onClick={goPrev}
              type="button"
            >
              ←
            </button>
            <button
              aria-label="Próximo banner"
              className="stamp-cut border border-white/35 bg-white/12 px-4 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition duration-200 hover:-translate-y-0.5 hover:border-ember/70 hover:bg-white/18"
              onClick={goNext}
              type="button"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
