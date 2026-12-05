import { useState, type FormEvent } from "react";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa6";
import { profile } from "../data/content";
import { Label, Tile } from "./ui";
import Reveal from "./Reveal";

// Free key from https://web3forms.com, set in a .env file as VITE_WEB3FORMS_KEY.
// Without it, the form opens the visitor's email app with the message filled in.
const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-white/[0.06] bg-ink/60 px-4 py-3 text-sm text-fg placeholder:text-dim/70 outline-none transition focus:border-accent/60 focus:bg-ink";

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // spam trap

    if (!FORM_KEY) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} · ${data.get("email")}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    data.append("access_key", FORM_KEY);
    data.append("subject", `Portfolio enquiry from ${data.get("name")}`);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <Tile className="w-full max-w-xl p-6 text-left md:p-8">
      <Label>Send a message</Label>
      <form onSubmit={onSubmit} className="mt-5 grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5">
            <span className="sr-only">Your name</span>
            <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
          </label>
          <label className="grid gap-1.5">
            <span className="sr-only">Your email</span>
            <input name="email" type="email" required autoComplete="email" placeholder="Your email" className={field} />
          </label>
        </div>
        <label className="grid gap-1.5">
          <span className="sr-only">Message</span>
          <textarea name="message" required rows={5} placeholder="Tell me about your project or role" className={`${field} resize-y`} />
        </label>
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
        <div className="mt-1 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"} <FaArrowRight className="text-xs" />
          </button>
          <p role="status" className="text-sm">
            {status === "sent" && <span className="text-accent">Thanks! I'll get back to you soon.</span>}
            {status === "error" && (
              <span className="text-red-400">
                Something went wrong. Please email me at{" "}
                <a href={`mailto:${profile.email}`} className="underline">
                  {profile.email}
                </a>
                .
              </span>
            )}
          </p>
        </div>
      </form>
    </Tile>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="flex flex-col items-center pb-28 pt-28 text-center md:pb-40 md:pt-40">
      <Reveal className="flex w-full flex-col items-center">
        <img src={profile.avatar} alt="" className="size-24 rounded-full object-cover ring-4 ring-white/[0.06] md:size-28" />
        <h2 className="mt-8 text-5xl font-medium leading-[1.02] tracking-tight md:text-7xl">
          Let's build
          <br />
          <span className="text-dim">something good</span>
        </h2>
        <p className="mt-6 max-w-md text-dim">
          I'm <span className="text-fg">open to work</span>: full-time roles and contract or freelance projects in frontend
          development, remote or in Lagos. If you have something in mind, I'd love to hear from you.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:brightness-110"
          >
            <FaWhatsapp /> Message on WhatsApp
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-white/[0.14]"
          >
            Email me <FaArrowRight className="text-xs" />
          </a>
        </div>
        <div className="mt-14 flex w-full justify-center">
          <ContactForm />
        </div>
      </Reveal>
    </section>
  );
}
