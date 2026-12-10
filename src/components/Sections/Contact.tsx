"use client";

import { useState } from "react";
import { PROFILE } from "@data/profile";
import { ArrowUpRight, Reveal, SectionHeading } from "@/components/ui";

const DETAILS = [
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "Phone", value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/[^+\d]/g, "")}` },
  { label: "Based in", value: PROFILE.location },
];

const field = "w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-accent";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const res = await fetch("/api/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    if (res?.ok) form.reset();
    setStatus(res?.ok ? "sent" : "error");
  }

  return (
    <section id="contact" className="container-x scroll-mt-20 py-24">
      <SectionHeading index="05" kicker="Contact" title="Let's build something" lead="Open to full-time roles and freelance projects. Tell me what you're working on." />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <dl className="divide-y divide-line border-y border-line">
            {DETAILS.map((d) => (
              <div key={d.label} className="flex flex-col gap-1 py-5">
                <dt className="font-mono text-xs tracking-widest text-muted uppercase">{d.label}</dt>
                <dd className="text-lg">
                  {d.href ? (
                    <a href={d.href} className="transition-colors hover:text-accent">
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2">
            {PROFILE.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent">
                  {s.label} <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-2 sm:p-8">
            <label className="grid gap-2 text-sm">
              Name
              <input name="name" required maxLength={100} autoComplete="name" placeholder="Jane Doe" className={field} />
            </label>
            <label className="grid gap-2 text-sm">
              Email
              <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="jane@company.com" className={field} />
            </label>
            <label className="grid gap-2 text-sm sm:col-span-2">
              Message
              <textarea name="message" required rows={5} maxLength={5000} placeholder="What are you building?" className={`${field} resize-none`} />
            </label>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" disabled={status === "sending"} className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-bg transition-colors hover:bg-fg disabled:opacity-60">
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
              <p role="status" className={`text-sm ${status === "error" ? "text-red-400" : "text-accent"}`}>
                {status === "sent" && "Thanks — I'll reply within a day."}
                {status === "error" && "Couldn't send. Email me directly instead."}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
