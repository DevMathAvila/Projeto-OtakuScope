import Link from "next/link";

export default function NotFound() {
  return (
    <div className="panel flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="editorial-number text-sm uppercase text-ink/45">404</p>
      <h1 className="text-5xl tracking-[0.06em] text-ink">Essa pagina sumiu do mapa</h1>
      <p className="max-w-xl text-base leading-8 text-ink/65">
        Talvez o slug ainda nao exista ou voce tenha entrado numa rota que a gente ainda nao abriu.
      </p>
      <Link className="stamp-cut border border-ember/80 bg-ember px-5 py-3 text-sm font-semibold uppercase tracking-[0.16em] text-white" href="/animes">
        Voltar para os animes
      </Link>
    </div>
  );
}
