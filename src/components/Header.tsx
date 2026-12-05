import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { profile, sections } from "../data/content";
import { useClock } from "../hooks/useClock";

export default function Header() {
  const time = useClock(profile.timeZone);
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex flex-col items-center px-4">
      <div className="flex w-full max-w-max items-center gap-2 rounded-full border border-white/[0.06] bg-panel/80 py-1.5 pl-1.5 pr-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl max-sm:max-w-none">
        <a href="#about" className="flex items-center gap-2.5 pr-2">
          <img src={profile.avatar} alt="" className="size-7 rounded-full object-cover" />
          <span className="text-sm font-medium">{profile.name}</span>
        </a>
        <span className="hidden h-4 w-px bg-line sm:block" />
        <span className="hidden px-2 text-xs text-dim sm:inline">
          Lagos <span className="font-mono tabular-nums text-fg/80">{time}</span>
        </span>
        <a
          href={profile.cv}
          download
          className="ml-auto rounded-full bg-white/[0.06] px-3 py-1.5 text-xs font-medium transition hover:bg-white/[0.12] sm:ml-0"
        >
          CV
        </a>
        <a
          href="#contact"
          className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-ink transition hover:brightness-110"
        >
          Contact
        </a>
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-8 place-items-center rounded-full bg-white/[0.06] xl:hidden"
        >
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="mt-2 flex w-full max-w-sm flex-col rounded-3xl border border-white/[0.06] bg-panel/95 p-2 backdrop-blur-xl xl:hidden"
        >
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-sm text-fg/85 hover:bg-white/[0.06]"
            >
              {s.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
