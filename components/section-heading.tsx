type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      {eyebrow ? (
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[var(--accent)]">{eyebrow}</p>
      ) : null}
      <h2 className="max-w-2xl font-[var(--font-heading)] text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">{description}</p>
    </div>
  );
}