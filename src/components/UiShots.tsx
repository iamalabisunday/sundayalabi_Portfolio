import { useEffect, useRef, type PointerEvent } from "react";
import { buildShots, uiDesigns } from "../data/content";

const COLUMNS = 6;
const WALL_WIDTH = "162.5rem"; // before scaling; fits 6 tiles per row

// Every tile is different: Behance designs and live builds alternate like a checkerboard.
const tiles = (() => {
  const designs = [...uiDesigns];
  const builds = [...buildShots];
  const total = designs.length + builds.length;
  return Array.from({ length: total }, (_, i) => {
    const row = Math.floor(i / COLUMNS);
    const wantDesign = (row + (i % COLUMNS)) % 2 === 0;
    const pick = (wantDesign && designs.length) || !builds.length ? designs.shift()! : builds.shift()!;
    return { ...pick, source: uiDesigns.includes(pick) ? "Behance" : "live site" };
  });
})();

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);

/**
 * A wall of shots that starts zoomed far out under the heading and grows to full
 * size as you scroll. Shots can be dragged around; a click without dragging opens the project.
 */
export default function UiShots() {
  const section = useRef<HTMLElement>(null);
  const wall = useRef<HTMLUListElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const drag = useRef<{ el: HTMLElement; x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);
  const offsets = useRef(new Map<HTMLElement, { x: number; y: number }>());

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const s = section.current;
      if (!s || !wall.current || !head.current) return;
      const range = s.offsetHeight - window.innerHeight;
      const p = reduce ? 0.5 : clamp(-s.getBoundingClientRect().top / range);
      const small = !window.matchMedia("(min-width: 48rem)").matches;
      const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const start = small ? 0.2 : 0.29;
      const end = small ? 0.6 : 1;
      const zoom = smooth(clamp((p - 0.08) / 0.92));
      const scale = start + (end - start) * zoom;
      // Before zooming, the wall sits under the heading with the same gap as every other
      // section (3.5rem, 2.5rem on phones). As it zooms, it moves to the middle of the screen.
      const headBottom = head.current.offsetTop + head.current.offsetHeight;
      const underHeading = headBottom + (small ? 2.5 : 3.5) * remPx;
      const centred = (window.innerHeight - wall.current.offsetHeight * scale) / 2;
      const y = underHeading + (centred - underHeading) * zoom;
      wall.current.style.transform = `translate(-50%, ${y / remPx}rem) scale(${scale})`;
      const fade = clamp(p / 0.25);
      head.current.style.opacity = String(1 - fade);
      head.current.style.transform = `translateY(${-2.5 * fade}rem)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const o = offsets.current.get(el) ?? { x: 0, y: 0 };
    drag.current = { el, x: e.clientX, y: e.clientY, ox: o.x, oy: o.y, moved: false };
    el.setPointerCapture(e.pointerId);
    el.style.zIndex = "10";
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d || d.el !== e.currentTarget) return;
    // Divide by the wall's scale so the shot follows the pointer exactly.
    const scale = wall.current ? wall.current.getBoundingClientRect().width / wall.current.offsetWidth : 1;
    const x = d.ox + (e.clientX - d.x) / scale;
    const y = d.oy + (e.clientY - d.y) / scale;
    if (Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) > 5) d.moved = true;
    offsets.current.set(d.el, { x, y });
    // Pointer positions come in screen pixels; store the offset in rem like the rest of the site.
    const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize);
    d.el.style.translate = `${x / remPx}rem ${y / remPx}rem`;
  };

  const onPointerUp = (e: PointerEvent<HTMLElement>, url: string) => {
    const d = drag.current;
    drag.current = null;
    e.currentTarget.style.zIndex = "";
    if (d && !d.moved) window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="shots" ref={section} className="relative mx-[calc(50%-50vw)] mt-14 h-[320svh] md:mt-20">
      <div className="sticky top-0 h-svh overflow-hidden [mask-image:linear-gradient(transparent,black_18%,black_78%,transparent),linear-gradient(to_right,transparent,black_13%,black_87%,transparent)] [mask-composite:intersect] xl:[mask-image:linear-gradient(transparent,black_18%,black_78%,transparent),linear-gradient(to_right,transparent_9.375rem,black_18.75rem,black_87%,transparent)]">
        <div ref={head} className="absolute inset-x-0 top-14 z-10 px-4 text-center md:top-20">
          <h2 className="text-4xl font-medium tracking-tight md:text-[3.625rem] md:leading-[1.05]">UI shots</h2>
          <p className="mx-auto mt-3 max-w-md text-dim">Designs from my Behance and screens from my live builds. Scroll to look closer, and drag shots around</p>
        </div>

        <ul
          ref={wall}
          className="absolute left-1/2 top-0 flex origin-top flex-wrap justify-center gap-6 will-change-transform"
          style={{ width: WALL_WIDTH, transform: "translate(-50%, 18.75rem) scale(0.29)" }}
        >
          {tiles.map((t, n) => (
            <li
              key={n}
              role="link"
              tabIndex={0}
              aria-label={`${t.title}, ${t.source}`}
              title={t.title}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={(e) => onPointerUp(e, t.url)}
              onKeyDown={(e) => e.key === "Enter" && window.open(t.url, "_blank", "noopener,noreferrer")}
              className="relative aspect-[808/632] h-[18.75rem] shrink-0 cursor-grab touch-none select-none overflow-hidden rounded-[1.4rem] bg-card active:cursor-grabbing"
            >
              <img src={t.image} alt="" draggable={false} loading="lazy" className="pointer-events-none size-full object-cover object-top" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
