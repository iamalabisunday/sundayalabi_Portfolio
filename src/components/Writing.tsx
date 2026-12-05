import { FiArrowUpRight } from "react-icons/fi";
import { articles } from "../data/content";
import { SectionHead, Tile } from "./ui";
import Reveal from "./Reveal";

/** Articles list. Renders nothing until articles are added in content.ts. */
export default function Writing() {
  if (!articles.length) return null;
  return (
    <section id="writing" className="pt-28 md:pt-40">
      <SectionHead title="Writing" subtitle="Notes on design, frontend and what I'm learning" />
      <Reveal>
        <Tile className="divide-y divide-line overflow-hidden">
          {articles.map((a) => (
            <a
              key={a.url}
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-6 p-6 transition hover:bg-white/[0.03] md:p-7"
            >
              <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-dim">{a.date}</span>
              <div className="flex-1">
                <h3 className="text-lg font-medium group-hover:text-accent">{a.title}</h3>
                <p className="mt-1 text-sm text-dim">{a.summary}</p>
              </div>
              <FiArrowUpRight className="mt-1 shrink-0 text-dim transition group-hover:text-accent" />
            </a>
          ))}
        </Tile>
      </Reveal>
    </section>
  );
}
