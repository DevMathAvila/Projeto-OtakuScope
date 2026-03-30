import Link from "next/link";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
};

export function AnimeSectionNav({
  items,
  currentHref
}: {
  items: NavItem[];
  currentHref: string;
}) {
  return (
    <div className="panel p-2">
      <div className="grid gap-2 sm:flex sm:flex-wrap">
        {items.map((item) => (
          <Link
            key={item.href}
            className={cn(
              "stamp-cut px-4 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-ink/62 transition duration-200 hover:bg-cream hover:text-ember sm:whitespace-nowrap sm:py-2",
              item.href === currentHref && "bg-ember text-white shadow-stamp"
            )}
            href={item.href}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
