import { SectionHeading } from "./section-heading";
import { projects } from "../lib/content";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Projects"
        title="Full-stack applications and real-world solutions"
        description="A collection of projects showcasing full-stack development, database design, API integration, and responsive frontend implementation."
      />
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {projects.map((project) => (
          <article key={project.title} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_20px_70px_rgba(2,8,23,0.18)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/30 hover:shadow-[0_28px_90px_rgba(2,8,23,0.28)]">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-muted">{project.duration}</p>
                <h3 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">{project.title}</h3>
              </div>
              <a href={project.githubHref} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-[var(--background)]/60 px-3 py-2 text-sm font-semibold text-[var(--accent)] transition hover:border-[var(--accent)] hover:bg-white/[0.08]">
                GitHub
              </a>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">{project.description}</p>
            
            {project.features && project.features.length > 0 && (
              <div className="mt-6 rounded-3xl border border-white/10 bg-[var(--background)]/55 p-4">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-muted">Key Features</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-[var(--foreground)]">
                      <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span className="leading-6 text-muted">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-[var(--background)]/60 px-3 py-1.5 text-sm font-medium text-[var(--foreground)]">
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