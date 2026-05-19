import { SectionHeading } from "./section-heading";
import { skillGroups } from "../lib/content";

export function SkillsSection() {
  return (
    <section id="skills" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Skills"
        title="Technologies and tools I work with"
        description="A comprehensive stack of programming languages, frameworks, databases, and development tools used in modern full-stack development."
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {skillGroups.map((group) => (
          <article key={group.title} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-lg font-semibold text-[var(--foreground)]">{group.title}</h3>
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-[var(--background)]/60 px-3 py-1.5 text-sm text-muted">
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}