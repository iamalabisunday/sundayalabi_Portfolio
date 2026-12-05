import { FaArrowDown, FaCss3Alt, FaFigma, FaGithub, FaHtml5, FaJs, FaPython, FaReact, FaSass, FaWhatsapp } from "react-icons/fa6";
import { SiFramer, SiNextdotjs, SiTailwindcss, SiTypescript } from "react-icons/si";
import type { IconType } from "react-icons";
import { profile } from "../data/content";
import { Dot, Label, Tile } from "./ui";
import Reveal from "./Reveal";
import BadgeIcon from "./BadgeIcon";

const tools: { name: string; Icon: IconType }[] = [
  { name: "Figma", Icon: FaFigma },
  { name: "HTML5", Icon: FaHtml5 },
  { name: "CSS3", Icon: FaCss3Alt },
  { name: "Sass", Icon: FaSass },
  { name: "JavaScript", Icon: FaJs },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "React", Icon: FaReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Framer", Icon: SiFramer },
  { name: "Python", Icon: FaPython },
  { name: "Git & GitHub", Icon: FaGithub },
];

function LagosMap() {
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
      <rect width="400" height="260" fill="#0e1110" />
      <path d="M0 200 C 80 180, 140 222, 220 196 S 340 172, 400 190 L400 260 L0 260Z" fill="#0b1916" />
      <g stroke="#202523" strokeWidth="1.1" fill="none">
        <path d="M0 40 L400 70" /><path d="M0 95 L400 110" /><path d="M0 150 L400 145" />
        <path d="M40 0 L70 260" /><path d="M110 0 L120 260" /><path d="M250 0 L240 260" />
        <path d="M320 0 L330 260" /><path d="M380 0 L360 260" /><path d="M0 0 L220 180" /><path d="M400 20 L200 190" />
        <path d="M60 20 L180 60 L170 120 L60 110Z" /><path d="M260 30 L350 45 L345 100 L255 95Z" />
      </g>
      <g stroke="#2c322f" strokeWidth="3" fill="none">
        <path d="M0 125 C 120 120, 200 140, 400 128" />
        <path d="M150 0 C 160 80, 190 150, 205 260" />
      </g>
      <g fill="#3a403d" fontFamily="sans-serif" fontSize="8">
        <text x="40" y="60">Ikeja</text><text x="275" y="80">Lekki</text>
        <text x="95" y="172">Surulere</text><text x="250" y="168">Victoria Island</text>
        <text x="60" y="230" fill="#22403a">Lagos Lagoon</text>
      </g>
    </svg>
  );
}

export default function About() {
  return (
    <section id="about" className="grid gap-3 pt-24 md:grid-cols-2 md:pt-28 lg:grid-cols-3 lg:grid-rows-[minmax(15.625rem,auto)_minmax(15.625rem,auto)]">
      {/* Photo */}
      <Reveal className="md:row-span-2">
        <Tile className="relative h-full min-h-[27.5rem] overflow-hidden">
          <img src={profile.photo} alt="Portrait of Sunday Alabi" className="absolute inset-0 size-full object-cover object-[50%_20%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7">
            <h1 className="text-3xl font-medium tracking-tight md:text-[2.125rem]">{profile.name}</h1>
            <span className="mt-3 inline-flex items-center gap-2.5 rounded-xl bg-white/[0.08] px-3.5 py-2 text-sm font-medium text-accent backdrop-blur">
              <Dot /> #OpenToWork
            </span>
          </div>
        </Tile>
      </Reveal>

      {/* Who am I */}
      <Reveal delay={80}>
        <Tile className="relative flex h-full min-h-[15.625rem] flex-col justify-between p-7">
          <Label>Who am I?</Label>
          <BadgeIcon className="absolute right-5 top-5 size-24 animate-[float_5s_ease-in-out_infinite] md:size-28" />
          <ul className="mt-16 space-y-1">
            {profile.roles.map((r, i) => (
              <li key={r} className={i === 0 ? "mb-1.5 text-2xl font-medium md:text-[1.75rem]" : "text-base text-dim md:text-lg"}>
                {r}
              </li>
            ))}
          </ul>
        </Tile>
      </Reveal>

      {/* Map */}
      <Reveal delay={160}>
        <Tile className="relative h-full min-h-[15.625rem] overflow-hidden">
          <LagosMap />
          <div className="relative p-7">
            <Label>Based in</Label>
          </div>
          <span className="absolute left-1/2 top-[56%] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink/80 py-1.5 pl-2 pr-3.5 text-sm backdrop-blur">
            <Dot /> {profile.location}
          </span>
        </Tile>
      </Reveal>

      {/* Tools */}
      <Reveal delay={240}>
        <Tile className="flex h-full flex-col gap-4 p-7">
          <Label>Tools</Label>
          <p className="text-sm text-fg/80">Responsive UI, accessibility, design systems and clean, scalable frontend code</p>
          <ul className="mt-auto grid grid-cols-6 gap-2">
            {tools.map(({ name, Icon }) => (
              <li
                key={name}
                title={name}
                className="grid aspect-square place-items-center rounded-xl bg-white/[0.06] text-lg text-fg/85 transition hover:-translate-y-0.5 hover:bg-white/[0.12]"
              >
                <Icon aria-label={name} />
              </li>
            ))}
          </ul>
        </Tile>
      </Reveal>

      {/* Experience */}
      <Reveal delay={320}>
        <Tile className="flex h-full flex-col p-7">
          <Label>Experience</Label>
          <p className="mt-4 flex items-end gap-3">
            <span className="text-6xl font-medium leading-[0.85] tracking-tight">2+</span>
            <span className="text-xl leading-tight text-dim">years in design<br />&amp; frontend</span>
          </p>
          <p className="mt-3 text-sm text-dim">Arcanum Lab, Pureworker, 30+ Frontend Mentor projects and Team Lead on 4 projects</p>
          <div className="mt-auto flex flex-wrap gap-2 pt-5">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2.5 text-sm font-medium text-ink transition hover:-translate-y-0.5"
            >
              <FaWhatsapp /> Message me
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-white/[0.12]"
            >
              Experience <FaArrowDown className="text-xs" />
            </a>
          </div>
        </Tile>
      </Reveal>
    </section>
  );
}
