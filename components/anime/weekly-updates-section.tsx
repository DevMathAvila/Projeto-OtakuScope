import Link from "next/link";
import { formatUpdateDateTime, getFeaturedWeeklyUpdates } from "@/lib/updates";
import { SectionTitle } from "@/components/ui/section-title";

export function WeeklyUpdatesSection() {
  const updates = getFeaturedWeeklyUpdates(3);

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle
          eyebrow="Atualizações da semana"
          title="As 3 que estão mais fire agora"
          description="Espaço para o Blackmat falar o que entrou, o que mudou e o que vale o clique primeiro dentro do mapa."
        />

        <Link
          className="stamp-cut inline-flex w-fit border border-ember/25 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-ember transition hover:-translate-y-0.5 hover:border-ember/55"
          href="/atualizacoes"
        >
          Ver todas as atualizações
        </Link>
      </div>

      <div className="space-y-4">
        {updates.map((update) => (
          <article key={update.slug} className="panel space-y-5 p-6 sm:p-7">
            <div className="border-b border-ember/14 pb-4">
              <p className="editorial-number text-xs uppercase text-ink/45">
                Postado por Blackmat · {formatUpdateDateTime(update.publishedAt)}
              </p>
              <h3 className="mt-3 text-3xl tracking-[0.05em] text-ink sm:text-4xl">{update.title}</h3>
            </div>

            <div className="space-y-4">
              <p className="text-sm leading-8 text-ink/72">{update.summary}</p>
              <p className="text-sm leading-8 text-ink/64">{update.content}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {update.tags.map((tag) => (
                <span
                  key={tag}
                  className="stamp-cut border border-ember/16 bg-cream px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-ink/62"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="border-t border-ember/14 pt-4 text-xs uppercase tracking-[0.18em] text-ember/82">
              Fim da atualização
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
