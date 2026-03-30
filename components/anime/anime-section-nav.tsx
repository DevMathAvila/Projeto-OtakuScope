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
    <div className="panel flex flex-wrap gap-2 p-2">
      {items.map((item) => (
        <Link
          key={item.href}
          className={cn(
            "stamp-cut px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-ink/62 transition duration-200 hover:bg-cream hover:text-ember",
            item.href === currentHref && "bg-ember text-white shadow-stamp"
          )}
          href={item.href}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}
