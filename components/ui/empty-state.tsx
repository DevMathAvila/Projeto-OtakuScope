export function EmptyState({
  title,
  description
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="panel flex min-h-48 flex-col items-center justify-center px-6 py-10 text-center">
      <p className="text-3xl tracking-[0.05em] text-ink">{title}</p>
      <p className="mt-3 max-w-xl text-sm leading-7 text-ink/65">{description}</p>
    </div>
  );
}
