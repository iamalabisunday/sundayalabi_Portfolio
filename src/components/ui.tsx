import type { ReactNode } from "react";

export function Label({ children }: { children: ReactNode }) {
  return <span className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-dim">{children}</span>;
}

export function Tile({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-[1.375rem] border border-white/[0.04] bg-card/70 ${className}`}>{children}</div>;
}

export function SectionHead({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="mb-10 text-center md:mb-14">
      <h2 className="text-4xl font-medium tracking-tight md:text-[3.625rem] md:leading-[1.05]">{title}</h2>
      <p className="mt-3 text-dim">{subtitle}</p>
    </header>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <li className="rounded-[0.625rem] bg-white/[0.06] px-3 py-1.5 text-sm text-fg/85">{children}</li>;
}

export function Dot() {
  return (
    <span className="relative flex size-2.5">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
      <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
    </span>
  );
}
