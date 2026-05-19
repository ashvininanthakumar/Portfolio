import { SectionHeading } from "./section-heading";
import { experienceItems } from "../lib/content";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Experience"
        title="Work, events, and collaboration"
        description="A short, credible summary of the team environments and learning activities that shaped how I build and communicate."
      />
      <div className="mt-8 grid gap-4">
        {experienceItems.map((item) => (
          <article key={item.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-2">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">Experience</p>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">{item.title}</h3>
              </div>
              <p className="rounded-full border border-white/10 bg-[var(--background)]/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-muted">{item.period}</p>
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-7 text-muted sm:text-base">{item.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-[var(--background)]/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}