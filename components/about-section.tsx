import { SectionHeading } from "./section-heading";
import { aboutPoints } from "../lib/content";

export function AboutSection() {
  return (
    <section id="about" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
        <SectionHeading
          eyebrow="About"
          title="Full-stack developer and CS undergraduate"
          description="With hands-on experience building scalable applications, I combine practical development skills with a passion for learning modern technologies and best practices."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {aboutPoints.map((point, index) => (
            <article key={point} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-[var(--accent)]">0{index + 1}</p>
              <p className="mt-4 text-sm leading-7 text-[var(--foreground)]">{point}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}