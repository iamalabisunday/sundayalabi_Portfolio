import { useEffect } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { caseStudyPages } from "../data/content";
import { Label, Tile } from "./ui";
import Reveal from "./Reveal";

export default function CaseStudyPage({ slug }: { slug: string }) {
  const page = caseStudyPages.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = page ? `${page.title} case study · Sunday Alabi` : "Case study not found · Sunday Alabi";
    return () => {
      document.title = "Sunday Alabi · Design Engineer & Frontend Developer";
    };
  }, [page]);

  if (!page) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 pt-24 text-center">
        <h1 className="text-4xl font-medium">Case study not found</h1>
        <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-5 py-3 text-sm font-medium hover:bg-white/[0.14]">
          <FiArrowLeft /> Back to featured work
        </a>
      </section>
    );
  }

  return (
    <article className="pt-28 md:pt-32">
      <a href="#work" className="inline-flex items-center gap-2 text-sm text-dim transition hover:text-fg">
        <FiArrowLeft /> Back to featured work
      </a>

      <header className="mt-8">
        <Label>Case study</Label>
        <h1 className="mt-3 text-5xl font-medium tracking-tight md:text-7xl">{page.title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg/80">{page.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={page.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-ink transition hover:brightness-110"
          >
            Visit the live site <FiArrowUpRight />
          </a>
          {page.repo && (
            <a
              href={page.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-5 py-3 text-sm font-medium transition hover:bg-white/[0.14]"
            >
              <FaGithub /> View the code
            </a>
          )}
        </div>
      </header>

      <Reveal>
        <div className="mt-12 overflow-hidden rounded-[1.375rem] border border-white/[0.06] bg-panel">
          <img src={page.hero} alt={`${page.title} home page`} className="aspect-[16/10] w-full object-cover object-top" />
        </div>
      </Reveal>

      <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {page.facts.map((f) => (
          <Tile key={f.label} className="p-5">
            <dt>
              <Label>{f.label}</Label>
            </dt>
            <dd className="mt-2 text-sm text-fg/90">{f.value}</dd>
          </Tile>
        ))}
      </dl>

      <div className="mt-20 flex flex-col gap-20 md:mt-28 md:gap-28">
        {page.sections.map((s, i) => (
          <Reveal key={s.heading}>
            <section className={`grid gap-8 ${s.image ? (s.image.mobile ? "md:grid-cols-[1fr_17.5rem]" : "") : ""} md:gap-12`}>
              <div className="max-w-2xl">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 text-3xl font-medium tracking-tight md:text-4xl">{s.heading}</h2>
                {s.body.map((para) => (
                  <p key={para} className="mt-4 leading-relaxed text-dim">
                    {para}
                  </p>
                ))}
              </div>
              {s.image && (
                <div
                  className={`overflow-hidden rounded-[1.375rem] border border-white/[0.06] bg-panel ${
                    s.image.mobile ? "mx-auto w-full max-w-[17.5rem]" : ""
                  }`}
                >
                  <img
                    src={s.image.src}
                    alt={s.image.alt}
                    loading="lazy"
                    className={`w-full object-cover object-top ${s.image.mobile ? "aspect-[390/844]" : "aspect-[16/10]"}`}
                  />
                </div>
              )}
            </section>
          </Reveal>
        ))}
      </div>

      <Tile className="mt-24 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
        <div>
          <h2 className="text-2xl font-medium md:text-3xl">Want something like this built?</h2>
          <p className="mt-2 text-dim">I design in Figma and ship it in React, Next.js and Tailwind CSS.</p>
        </div>
        <a href="#contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink">
          Get in touch
        </a>
      </Tile>
    </article>
  );
}
