import { useCallback, useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";
import { certificates, type Certificate } from "../data/content";
import { SectionHead } from "./ui";
import Reveal from "./Reveal";

// Row 2 starts halfway through the list, so the two rows never show the same card side by side.
const half = Math.ceil(certificates.length / 2);
const rows = [
  { items: certificates, reverse: false },
  { items: [...certificates.slice(half), ...certificates.slice(0, half)], reverse: true },
];

function Card({ c, hidden, onOpen }: { c: Certificate; hidden: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={hidden ? undefined : `View ${c.title}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : 0}
      // A fixed width (from the card height and the certificate's shape) keeps every browser's rows the same length.
      style={{ width: `calc(var(--card-h) * ${(c.width / c.height).toFixed(4)})`, height: "var(--card-h)" }}
      className="group relative block shrink-0 cursor-zoom-in overflow-hidden rounded-[1.25rem] bg-white p-0 text-left md:rounded-[1.1rem]"
    >
      <img
        src={c.image}
        alt=""
        draggable={false}
        className="block size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1.5 items-baseline justify-between gap-3 bg-gradient-to-t from-black/85 to-transparent px-4 pb-3.5 pt-12 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="text-sm font-medium text-white">{c.title}</span>
        <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-white/60">{c.issuer}</span>
      </span>
    </button>
  );
}

function Lightbox({ index, onClose, onStep }: { index: number; onClose: () => void; onStep: (d: number) => void }) {
  const c = certificates[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onStep]);

  const round = "grid size-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={c.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[60] flex animate-[fadeIn_0.3s_ease-out] flex-col items-center justify-center gap-5 bg-black/85 p-4 backdrop-blur-md md:p-10"
    >
      <img
        key={c.image}
        src={c.image}
        alt={`${c.title}, ${c.issuer}, ${c.date}`}
        className="block max-h-[78vh] w-auto max-w-[min(92vw,80rem)] animate-[fadeIn_0.35s_ease-out] rounded-[1.2rem] bg-white"
      />
      <div className="flex items-center gap-4 text-white">
        <button type="button" aria-label="Previous certificate" onClick={() => onStep(-1)} className={round}>
          <FiChevronLeft className="size-5" />
        </button>
        <div className="min-w-40 max-w-[60vw] text-center">
          <p className="text-sm font-medium leading-5">{c.title}</p>
          <p className="mt-0.5 font-mono text-[0.6875rem] text-white/50">
            {c.issuer} · {c.date} · {index + 1} / {certificates.length}
          </p>
        </div>
        <button type="button" aria-label="Next certificate" onClick={() => onStep(1)} className={round}>
          <FiChevronRight className="size-5" />
        </button>
      </div>
      <button type="button" aria-label="Close" autoFocus onClick={onClose} className={`${round} absolute right-4 top-4 md:right-8 md:top-8`}>
        <FiX className="size-5" />
      </button>
    </div>
  );
}

/**
 * Two rows of certificates that drift slowly in opposite directions, with soft faded edges.
 * Both rows keep moving at all times; clicking a card opens it full size with previous/next controls.
 */
export default function Certificates() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + certificates.length) % certificates.length)),
    []
  );

  return (
    <section id="certificates" className="pt-28 md:pt-40">
      <SectionHead title="Certificates" subtitle="Courses, bootcamps and recognition along the way" />

      <Reveal>
        <div className="space-y-6 [--card-h:13.75rem] md:[--card-h:21.25rem]">
          {rows.map((row, r) => (
            <div key={r} className="fade-x-soft overflow-hidden motion-reduce:overflow-x-auto">
              <div className="marquee-track gap-6 pr-6" style={{ animationDirection: row.reverse ? "reverse" : "normal" }}>
                {/* The list is drawn twice so the loop is seamless; the copy is hidden from screen readers */}
                {[0, 1].map((copy) =>
                  row.items.map((c) => (
                    <Card
                      key={`${copy}-${c.image}`}
                      c={c}
                      hidden={copy === 1 || r === 1}
                      onOpen={() => setOpen(certificates.indexOf(c))}
                    />
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {open !== null && <Lightbox index={open} onClose={close} onStep={step} />}
    </section>
  );
}
