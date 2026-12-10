/** Fades content up as it scrolls in. Pure CSS (see .reveal), so content is visible without JS. */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}

/** Section opener: mono index kicker, large title ending in an accent full stop, optional lead. */
export function SectionHeading({ index, kicker, title, lead, children }: { index: string; kicker: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">
          <span className="text-accent">{index}</span> // {kicker}
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          {title}
          <span className="text-accent">.</span>
        </h2>
        {lead && <p className="mt-4 text-muted">{lead}</p>}
      </div>
      {children}
    </Reveal>
  );
}

export function Chip({ children, active, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-full border px-4 py-2 font-mono text-xs transition-colors ${
        active ? "border-accent bg-accent text-bg" : "border-line text-muted hover:border-fg hover:text-fg"
      }`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">{children}</span>;
}

export function ArrowUpRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

const button = {
  primary: "bg-accent text-bg hover:bg-fg",
  ghost: "border border-line text-fg hover:border-fg",
} as const;

export function ButtonLink({ href, variant = "primary", children, external }: { href: string; variant?: keyof typeof button; children: React.ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={`inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-medium transition-colors ${button[variant]}`}
    >
      {children}
    </a>
  );
}
