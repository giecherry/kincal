interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeader({ eyebrow, title, description }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rose-700">{eyebrow}</p> : null}
      <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl lg:text-2xl">{title}</h2>
      {description ? <p className="mt-3 text-sm leading-6 text-stone-700 sm:text-base lg:text-sm">{description}</p> : null}
    </div>
  );
}
