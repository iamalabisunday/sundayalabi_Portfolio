import { FaBehance, FaGithub, FaLinkedinIn, FaRegEnvelope, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { profile, sections } from "../data/content";
import { useActiveSection } from "../hooks/useActiveSection";

const ids = sections.map((s) => s.id);

export default function SideNav() {
  const active = useActiveSection(ids);

  return (
    <>
      <nav aria-label="Sections" className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3.5 xl:flex">
        {sections.map((s) => {
          const isActive = active === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`group flex items-center gap-2.5 text-[0.8125rem] transition-colors ${
                isActive ? "text-fg" : "text-dim hover:text-fg"
              }`}
            >
              <span
                className={`h-px bg-current transition-all duration-300 ${isActive ? "w-6" : "w-2.5 group-hover:w-4"}`}
              />
              {s.label}
            </a>
          );
        })}
      </nav>

      <div className="fixed bottom-6 left-6 z-40 hidden gap-2 xl:flex">
        {[
          { href: profile.whatsapp, label: "WhatsApp", Icon: FaWhatsapp },
          { href: profile.x, label: "X", Icon: FaXTwitter },
          { href: profile.linkedin, label: "LinkedIn", Icon: FaLinkedinIn },
          { href: profile.github, label: "GitHub", Icon: FaGithub },
          { href: profile.behance, label: "Behance", Icon: FaBehance },
          { href: `mailto:${profile.email}`, label: "Email", Icon: FaRegEnvelope },
        ].map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-8 place-items-center rounded-full bg-white/[0.06] text-sm text-dim transition hover:bg-white/[0.12] hover:text-fg"
          >
            <Icon />
          </a>
        ))}
      </div>
    </>
  );
}
