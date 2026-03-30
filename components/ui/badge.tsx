import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  style
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={cn(
        "stamp-cut inline-flex items-center border border-ember/25 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-ember shadow-stamp",
        className
      )}
      style={style}
    >
      {children}
    </span>
  );
}
