import { useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { caseStudies } from "../data/content";
import { Label, SectionHead, Tag } from "./ui";

const STICK_TOP = 6; // rem from the top of the viewport where the first card sticks
const STEP = 0.875; // rem: each following card sticks a little lower, so the edges stack
const SHRINK = 0.05; // how much a card shrinks once the next one covers it

/**
 * Stacking cards: each card sticks near the top while the next one slides over it.
 * The covered card scales down and dims as it is covered. Disabled below lg and for reduced motion.
 */
function useStackingCards(count: number) {
  const wrappers = useRef<(HTMLDivElement | null)[]>([]);
  const inners = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const lg = window.matchMedia("(min-width: 64rem)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      frame = 0;
      const active = lg.matches && !reduce.matches;
      for (let i = 0; i < count; i++) {
        const inner = inners.current[i];
        if (!inner) continue;
        const next = wrappers.current[i + 1];
        let progress = 0;
        if (active && next) {
          const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const myTop = (STICK_TOP + i * STEP) * remPx;
          const nextTop = next.getBoundingClientRect().top;
          // 0 when the next card is a viewport away, 1 when it has reached this card's sticky position
          progress = Math.min(1, Math.max(0, (window.innerHeight - nextTop) / (window.innerHeight - myTop)));
        }
        inner.style.transform = progress ? `scale(${1 - SHRINK * progress})` : "";
        inner.style.filter = progress ? `brightness(${1 - 0.35 * progress})` : "";
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    lg.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      lg.removeEventListener("change", onScroll);
    };
  }, [count]);

  return { wrappers, inners };
}

export default function FeaturedWork() {
  const { wrappers, inners } = useStackingCards(caseStudies.length);

  return (
    <section id="work" className="pt-28 md:pt-40">
      <SectionHead title="Featured work" subtitle="From design to working interface" />

      <div className="flex flex-col gap-4 lg:gap-10">
        {caseStudies.map((c, i) => (
          <div
            key={c.title}
            ref={(el) => {
              wrappers.current[i] = el;
            }}
            className="lg:sticky"
            style={{ top: `${STICK_TOP + i * STEP}rem` }}
          >
            <div
              ref={(el) => {
                inners.current[i] = el;
              }}
              className="group grid origin-top overflow-hidden rounded-[1.375rem] border border-white/[0.06] bg-card p-2 shadow-2xl shadow-black/50 will-change-transform md:grid-cols-[1.15fr_1fr]"
            >
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`relative block aspect-[16/10] overflow-hidden rounded-[1rem] ${c.lightMedia ? "bg-[#f1f3f2]" : "bg-panel"}`}
              >
                <img
                  src={c.image}
                  alt={`${c.title} screenshot`}
                  loading="lazy"
                  className={`size-full transition-transform duration-700 group-hover:scale-[1.03] ${
                    c.lightMedia ? "object-contain p-6" : "object-cover object-top"
                  }`}
                />
              </a>
              <div className="relative flex flex-col gap-3 p-6 md:p-8">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${c.title}`}
                  className="absolute right-6 top-6 grid size-10 place-items-center rounded-full bg-white/[0.06] text-lg transition group-hover:bg-accent group-hover:text-ink"
                >
                  <FiArrowUpRight />
                </a>
                <Label>{c.meta}</Label>
                <h3 className="pr-12 text-2xl font-medium md:text-[1.75rem]">{c.title}</h3>
                <p className="text-lg leading-snug">{c.lead}</p>
                <p className="text-sm text-dim">{c.description}</p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-5 pt-3 text-sm">
                  {c.slug && (
                    <a href={`#/case-study/${c.slug}`} className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline">
                      Read the case study <FiArrowRight />
                    </a>
                  )}
                  {c.repo && (
                    <a
                      href={c.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-dim transition hover:text-fg"
                    >
                      <FaGithub /> View code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
