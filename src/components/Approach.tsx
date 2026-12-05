import { steps } from "../data/content";
import { SectionHead, Tile } from "./ui";
import Reveal from "./Reveal";

export default function Approach() {
  return (
    <section id="approach" className="pt-28 md:pt-40">
      <SectionHead title="What I do" subtitle="Designer. Developer. Always learning." />
      <div className="grid gap-3 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 80} className="h-full">
            <Tile className="flex h-full flex-col p-7">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-10 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">{s.text}</p>
            </Tile>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
