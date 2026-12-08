import { FiArrowUpRight } from "react-icons/fi";
import { education, experience, learning, stats } from "../data/content";
import { Dot, Label, SectionHead, Tag, Tile } from "./ui";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="pt-28 md:pt-40">
      <SectionHead title="Experience" subtitle="Where I've designed and built" />

      <div className="flex flex-col gap-3">
        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 80}>
            <Tile className="grid gap-6 p-7 md:grid-cols-[13.75rem_1fr] md:p-8">
              <div>
                <span className="font-mono text-sm text-accent">{job.year}</span>
                <h3 className="mt-3 text-2xl font-medium">{job.company}</h3>
                <p className="mt-1 text-sm text-dim">{job.place}</p>
              </div>
              <div>
                <p className="text-lg font-medium">{job.role}</p>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-sm leading-relaxed text-dim">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Tile>
          </Reveal>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {stats.map((st, i) => (
          <Reveal key={st.label} delay={i * 60} className="h-full">
            <Tile className="flex h-full flex-col p-7">
              <span className="text-5xl font-medium tracking-tight md:text-6xl">{st.value}</span>
              <p className="mt-2 text-sm text-dim">{st.label}</p>
              {st.url && (
                <a
                  href={st.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex w-max items-center gap-1.5 pt-5 text-sm font-medium text-fg/90 transition hover:text-accent"
                >
                  {st.cta} <FiArrowUpRight />
                </a>
              )}
            </Tile>
          </Reveal>
        ))}
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <Reveal className="h-full">
          <Tile className="flex h-full flex-col p-7">
            <Label>Education</Label>
            <ol className="mt-5 flex flex-1 flex-col divide-y divide-line">
              {education.map((e, i) => (
                <li key={e.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="font-mono text-sm text-dim/70">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-medium">{e.title}</h3>
                    <p className="mt-1 text-sm text-dim">{e.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Tile>
        </Reveal>

        <Reveal delay={80} className="h-full">
          <Tile className="relative flex h-full flex-col overflow-hidden p-7">
            <div aria-hidden="true" className="absolute -right-16 -top-16 size-48 rounded-full bg-accent/10 blur-3xl" />
            <span className="flex items-center gap-2.5">
              <Dot />
              <Label>Currently learning</Label>
            </span>
            <p className="mt-6 text-3xl font-medium leading-tight tracking-tight">{learning.now}</p>
            <p className="mt-2 text-sm text-dim">{learning.goal}</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              {learning.next.map((n) => (
                <Tag key={n}>{n}</Tag>
              ))}
            </ul>
          </Tile>
        </Reveal>
      </div>
    </section>
  );
}
