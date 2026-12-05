import { useState } from "react";
import { FaArrowLeft, FaArrowRight, FaWhatsapp } from "react-icons/fa6";
import { profile, publishedTestimonials as testimonials, teamworkFocus } from "../data/content";
import { Label, SectionHead } from "./ui";
import Reveal from "./Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

function Initials({ name }: { name: string }) {
  const letters = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return <span className="grid size-full place-items-center bg-white/[0.08] text-lg font-medium text-fg/80">{letters}</span>;
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const t = testimonials[index];
  const hasReviews = total > 0;
  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total);

  return (
    <section id="testimonials" className="pt-28 md:pt-40">
      <SectionHead
        title={hasReviews ? "Testimonials" : "Teamwork"}
        subtitle={hasReviews ? "Teamwork, collaboration and what people say" : "How I work with designers and developers"}
      />
      <Reveal>
        <div className="rounded-[1.75rem] border border-white/[0.04] bg-panel p-6 md:p-12">
          {/* Intro + focus list */}
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="text-3xl font-medium tracking-tight md:text-[2.5rem]">Teamwork &amp; growth</h3>
              <p className="mt-4 max-w-sm text-dim">
                I've worked with teams across four organisations, shipping projects through code reviews, pair programming and clear design handoffs. I'm eager to keep growing alongside experienced engineers.
              </p>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2.5 text-sm font-medium transition hover:bg-white/[0.14]"
              >
                <FaWhatsapp /> Get in touch
              </a>
            </div>
            <ol className="flex flex-col justify-center gap-5">
              {teamworkFocus.map((f, i) => (
                <li key={f} className="flex items-baseline gap-5">
                  <span className="font-mono text-xs text-accent">{pad(i + 1)}</span>
                  <span className="text-xl md:text-2xl">{f}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Reviews carousel: hidden until there is at least one approved testimonial */}
          {hasReviews && (
          <>
          <div className="mt-14 flex items-end justify-between gap-4">
            <h3 className="text-2xl font-medium md:text-3xl">What people say</h3>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tabular-nums text-dim" aria-live="polite">
                {pad(index + 1)} / {pad(total)}
              </span>
              <button
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="grid size-9 place-items-center rounded-full bg-white/[0.06] text-sm transition hover:bg-white/[0.14]"
              >
                <FaArrowLeft />
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="grid size-9 place-items-center rounded-full bg-white/[0.06] text-sm transition hover:bg-white/[0.14]"
              >
                <FaArrowRight />
              </button>
            </div>
          </div>

          <div className="relative mt-8 pb-6 md:px-6">
            {/* stacked cards behind */}
            <div aria-hidden="true" className="absolute inset-x-6 bottom-0 top-6 rotate-[1.2deg] rounded-[1.375rem] bg-card/60 md:inset-x-12" />
            <div aria-hidden="true" className="absolute inset-x-3 bottom-3 top-3 -rotate-[0.6deg] rounded-[1.375rem] bg-card/80 md:inset-x-9" />

            <figure
              key={index}
              className="relative -rotate-[1deg] rounded-[1.375rem] border border-white/[0.05] bg-card p-7 shadow-2xl shadow-black/40 animate-[fadeIn_.4s_ease-out] md:p-10"
            >
              <div className="absolute -right-2 -top-6 size-16 rotate-[4deg] overflow-hidden rounded-xl border-4 border-fg/90 shadow-lg md:-right-3 md:size-20">
                {t.photo ? <img src={t.photo} alt="" className="size-full object-cover" /> : <Initials name={t.name} />}
              </div>
              <Label>A note from {t.name.split(" ")[0]}</Label>
              <blockquote className="mt-5 max-w-3xl text-base leading-relaxed text-fg/90 md:text-lg">«{t.quote}»</blockquote>
              <figcaption className="mt-7">
                <span className="block font-hand text-3xl leading-none text-accent">{t.name}</span>
                <span className="mt-1 block text-sm text-dim">{t.role}</span>
              </figcaption>
            </figure>
          </div>

          <div className="mt-6 flex justify-center gap-1.5">
            {testimonials.map((x, i) => (
              <button
                key={x.name + i}
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                className={`h-1 rounded-full transition-all ${i === index ? "w-6 bg-fg" : "w-3 bg-white/20 hover:bg-white/40"}`}
              />
            ))}
          </div>
          </>
          )}
        </div>
      </Reveal>
    </section>
  );
}
