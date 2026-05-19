"use client";

import { useState } from "react";
import { ButtonLink } from "./button-link";
import { navigationLinks, socialLinks } from "../lib/content";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color-mix(in_srgb,var(--background)_72%,transparent)] shadow-[0_12px_42px_rgba(2,8,23,0.26)] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="group flex items-center text-[var(--foreground)]">
          <span className="flex flex-col leading-tight">
            <span className="font-[var(--font-heading)] text-lg font-semibold tracking-tight">Ashvini Nanthakumar</span>
            <span className="text-[0.72rem] font-medium uppercase tracking-[0.28em] text-muted">Portfolio</span>
          </span>
        </a>

        <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 md:flex">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className="rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-white/[0.06] hover:text-[var(--foreground)]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href={socialLinks.github} external variant="ghost">
            GitHub
          </ButtonLink>
          <ButtonLink href="#contact">Contact</ButtonLink>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-semibold text-[var(--foreground)] shadow-sm md:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className="mx-auto mt-3 max-w-6xl rounded-[1.5rem] border border-white/10 bg-[color-mix(in_srgb,var(--background)_88%,transparent)] p-4 shadow-[0_18px_56px_rgba(2,8,23,0.26)] md:hidden">
          <nav className="grid gap-2">
            {navigationLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-[var(--foreground)] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex gap-3">
            <ButtonLink href={socialLinks.github} external variant="outline">
              GitHub
            </ButtonLink>
            <ButtonLink href="#contact" variant="solid">
              Contact
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}