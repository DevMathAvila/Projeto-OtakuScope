"use client";

export function DevelopmentBadge() {
  return (
    <div className="pointer-events-none fixed bottom-3 left-3 z-[70] sm:bottom-auto sm:left-auto sm:right-4 sm:top-4">
      <div className="stamp-cut border border-white/30 bg-[rgba(26,10,0,0.76)] px-3 py-2 text-white shadow-[0_14px_34px_rgba(0,0,0,0.24)] backdrop-blur-md sm:px-4 sm:py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff7a2f] opacity-80" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#ff6b00] shadow-[0_0_12px_rgba(255,107,0,0.8)]" />
          </span>
          <div className="space-y-0.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75 sm:text-[11px]">
              Em desenvolvimento
            </p>
            <p className="text-[11px] leading-4 text-white/92 sm:text-xs">
              Otaku Scope ainda está em construção
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
