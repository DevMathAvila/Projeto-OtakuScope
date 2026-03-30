import { Badge } from "@/components/ui/badge";

export function SectionTitle({
  eyebrow,
  title,
  description
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <Badge>{eyebrow}</Badge>
      <div className="space-y-3">
        <h2 className="text-4xl tracking-[0.06em] text-ink sm:text-5xl">{title}</h2>
        <p className="text-base leading-8 text-ink/72 sm:text-lg">{description}</p>
      </div>
    </div>
  );
}
