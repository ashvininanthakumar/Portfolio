import { ButtonLink } from "../../components/button-link";
import { contactDetails, socialLinks } from "../../lib/content";

export default function ResumePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center px-5 py-16 sm:px-6 lg:px-8">
      <section className="glass-panel w-full rounded-[2rem] p-8 sm:p-10">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[var(--accent)]">Resume</p>
        <h1 className="mt-3 font-[var(--font-heading)] text-4xl font-semibold tracking-tight sm:text-5xl">Ashvini Nanthakumar</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted sm:text-lg">
          Computer Science undergraduate focused on full-stack development, APIs, and responsive UI delivery. Download the latest PDF resume below.
        </p>

        <div className="mt-8 grid gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:grid-cols-3">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted">Email</p>
            <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">{contactDetails.email}</p>
          </div>
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted">GitHub</p>
            <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">ashvininanthakumar</p>
          </div>
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted">LinkedIn</p>
            <p className="mt-2 text-sm font-semibold text-[var(--foreground)]">ashvini-nanthakumar</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={socialLinks.resume} download>
            Download Resume
          </ButtonLink>
          <ButtonLink href={socialLinks.github} external>
            GitHub
          </ButtonLink>
          <ButtonLink href={socialLinks.linkedin} external variant="outline">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={contactDetails.email} external variant="ghost">
            Email
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}