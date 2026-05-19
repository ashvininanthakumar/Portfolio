import { SectionHeading } from "./section-heading";
import { contactDetails } from "../lib/content";

export function ContactSection() {
  return (
    <section id="contact" className="section-anchor mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="glass-panel rounded-[2rem] p-6 sm:p-8">
          <SectionHeading
            eyebrow="Contact"
            title="Contact me"
            description="Reach out via email, LinkedIn, or GitHub to discuss opportunities, projects, or any collaboration ideas."
          />
          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${contactDetails.email}`}
              className="block rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-4 transition hover:border-[var(--accent)] hover:bg-white/[0.06]"
            >
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-muted">Email</p>
              <p className="mt-2 text-sm font-semibold text-[var(--foreground)] sm:text-base">{contactDetails.email}</p>
            </a>
            <a
              href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}
              className="block rounded-3xl border border-white/10 bg-white/[0.04] px-5 py-4 transition hover:border-[var(--accent)] hover:bg-white/[0.06]"
            >
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-muted">Phone</p>
              <p className="mt-2 text-sm font-semibold text-[var(--foreground)] sm:text-base">{contactDetails.phone}</p>
            </a>
            <div className="flex flex-wrap gap-3">
              <a
                href={contactDetails.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                LinkedIn
              </a>
              <a
                href={contactDetails.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}