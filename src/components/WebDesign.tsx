import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { webProjects } from "../data/content";
import { SectionHead } from "./ui";
import Reveal from "./Reveal";

const DURATION = 5000; // ms each slide stays before moving on

/** Auto-playing slider of live websites with segmented progress bars, like a story viewer. */
export default function WebDesign() {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);
  const total = webProjects.length;

  // Advance the active segment; pause on hover/focus and while the tab is hidden.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!paused && !document.hidden) {
        elapsed.current += dt;
        if (elapsed.current >= DURATION) {
          elapsed.current = 0;
          setIndex((i) => (i + 1) % total);
        }
        setProgress(elapsed.current / DURATION);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, total]);

  const goTo = (i: number) => {
    elapsed.current = 0;
    setProgress(0);
    setIndex((i + total) % total);
  };

  return (
    <section id="web" className="pt-28 md:pt-40">
      <SectionHead title="Web design" subtitle="Websites and landing pages. Each card opens the project" />

      <Reveal>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") goTo(index + 1);
            if (e.key === "ArrowLeft") goTo(index - 1);
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Web design projects"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.375rem] border border-white/[0.06] bg-panel shadow-2xl shadow-black/50">
            {webProjects.map((p, i) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden={i !== index}
                tabIndex={i === index ? 0 : -1}
                className={`group absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
              >
                <img
                  src={p.image}
                  alt={`${p.title} website`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`size-full object-cover object-top transition-transform duration-[6000ms] ease-linear ${
                    i === index ? "scale-[1.04]" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0" />
                <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3.5 py-2 font-mono text-[0.6875rem] uppercase tracking-wider text-fg/90 ring-1 ring-white/15 backdrop-blur md:right-6 md:top-6">
                  {p.tech}
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-8">
                  <div>
                    <h3 className="text-xl font-medium md:text-3xl">{p.title}</h3>
                    <p className="mt-1 max-w-md text-sm text-fg/70 max-sm:hidden">{p.description}</p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 backdrop-blur transition group-hover:bg-accent group-hover:text-ink">
                    <FiArrowUpRight />
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Segmented progress */}
          <div className="mx-auto mt-5 flex max-w-xl gap-1.5">
            {webProjects.map((p, i) => (
              <button
                key={p.url}
                onClick={() => goTo(i)}
                aria-label={`Show ${p.title}`}
                aria-current={i === index}
                className="group h-5 flex-1 py-2"
              >
                <span className="block h-0.5 overflow-hidden rounded-full bg-white/15 group-hover:bg-white/30">
                  <span
                    className="block h-full rounded-full bg-fg"
                    style={{ width: i < index ? "100%" : i === index ? `${progress * 100}%` : "0%" }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
