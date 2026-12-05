import { profile } from "../data/content";

const link = "transition hover:text-fg";

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-3 border-t border-line/60 py-6 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-dim sm:flex-row">
      <span>© {new Date().getFullYear()} Sunday Alabi · Design Engineer</span>
      <nav aria-label="Contact links" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
        <a href={`mailto:${profile.email}`} className={`${link} normal-case tracking-normal`}>{profile.email}</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
        <a href={profile.behance} target="_blank" rel="noopener noreferrer" className={link}>Behance</a>
        <a href={profile.cv} download className={link}>CV</a>
      </nav>
    </footer>
  );
}
