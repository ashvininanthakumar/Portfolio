import Link from "next/link";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "ghost" | "outline";
  external?: boolean;
  download?: boolean;
};

export function ButtonLink({ href, children, variant = "solid", external = false, download = false }: ButtonLinkProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-2xl border px-5 py-3 text-sm font-semibold tracking-tight transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]";

  const variantClasses =
    variant === "solid"
      ? "border-transparent bg-[linear-gradient(135deg,var(--accent),var(--accent-strong))] text-slate-950 shadow-[0_16px_40px_rgba(96,165,250,0.18)] hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(34,211,238,0.2)]"
      : variant === "outline"
        ? "border-[var(--border)] bg-white/5 text-[var(--foreground)] backdrop-blur-sm hover:border-[var(--accent)] hover:bg-white/10 hover:text-[var(--foreground)]"
        : "border-transparent bg-transparent text-[var(--foreground)] hover:bg-white/[0.06] hover:text-[var(--accent)]";

  if (external || download) {
    return (
      <a
        className={`${baseClasses} ${variantClasses}`}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        download={download ? true : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link className={`${baseClasses} ${variantClasses}`} href={href}>
      {children}
    </Link>
  );
}