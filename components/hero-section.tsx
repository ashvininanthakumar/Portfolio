import Image from "next/image";
import { ButtonLink } from "./button-link";
import { heroData, socialLinks } from "../lib/content";
import profileImage from "./profile.jpeg";

export function HeroSection() {
  return (
    <section id="home" className="section-anchor mx-auto max-w-6xl px-5 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.34em] text-[var(--accent)] shadow-sm backdrop-blur-sm">
            {heroData.eyebrow}
          </div>
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.34em] text-muted">{heroData.name}</p>
              <h1 className="max-w-3xl text-balance font-[var(--font-heading)] text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                {heroData.headline}
              </h1>
            </div>
            <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">{heroData.summary}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={socialLinks.github} external>
              GitHub
            </ButtonLink>
            <ButtonLink href={socialLinks.linkedin} external variant="outline">
              LinkedIn
            </ButtonLink>
            <ButtonLink href={socialLinks.resume} variant="ghost" download>
              Resume
            </ButtonLink>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              "Full-stack development",
              "API design",
              "Responsive interfaces"
            ].map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-muted backdrop-blur-sm">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(30,41,59,0.95),rgba(8,14,28,0.95))] shadow-2xl">
            <div className="relative h-full w-full">
              <Image
                src={profileImage}
                alt="Ashvini Nanthakumar"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,8,23,0.08),rgba(2,8,23,0.28))]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
