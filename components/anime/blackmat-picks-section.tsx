import Image from "next/image";
import Link from "next/link";
import { getBlackmatPicks } from "@/lib/updates";
import { SectionTitle } from "@/components/ui/section-title";

export function BlackmatPicksSection() {
  const picks = getBlackmatPicks();

  return (
    <section className="space-y-8">
      <SectionTitle
        eyebrow="Indicações do Blackmat"
        title="Coisas boas que ainda não estão em todo holofote"
        description="Aquela parte da home que parece dica de alguém que realmente assiste anime com curiosidade e não só segue hype automático."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {picks.map((pick) => (
          <article key={pick.slug} className="panel overflow-hidden p-0">
            <div
              className={`relative h-48 overflow-hidden bg-gradient-to-br ${pick.gradient ?? "from-[#fff4ea] via-[#ffd7bd] to-[#ff8a4c]"}`}
            >
              {pick.imageSrc ? (
                <Image
                  alt={`Banner de ${pick.title}`}
                  className="object-cover"
                  fill
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  src={pick.imageSrc}
                />
              ) : null}
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(26,10,0,0.02),rgba(26,10,0,0.56))]" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="inline-flex rounded-full border border-white/22 bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-ember shadow-stamp">
                  {pick.badge}
                </p>
                <h3 className="mt-3 text-3xl tracking-[0.05em] text-white drop-shadow-[0_10px_24px_rgba(26,10,0,0.45)]">
                  {pick.title}
                </h3>
              </div>
            </div>

            <div className="space-y-4 p-6">
              <p className="text-sm leading-8 text-ink/68">{pick.pitch}</p>
              <p className="text-sm leading-8 text-ember">{pick.whyNow}</p>

              <Link
                className="stamp-cut inline-flex border border-ember/20 bg-cream px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ember transition hover:-translate-y-0.5 hover:border-ember/50"
                href={`/animes/${pick.animeSlug}`}
              >
                Explorar recomendação
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
