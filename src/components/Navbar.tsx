"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV, PROFILE } from "@data/profile";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/70 backdrop-blur-md">
      <nav className="container-x flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-sm font-semibold" onClick={() => setOpen(false)}>
          parvez<span className="text-accent">.</span>dev
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-sm text-muted transition-colors hover:text-fg">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.cv}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-line px-4 py-2 text-xs font-medium transition-colors hover:border-accent hover:text-accent sm:block"
          >
            Resume
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`block h-px w-4 bg-fg transition-transform ${open ? "translate-y-px rotate-45" : "-translate-y-1"}`} />
            <span className={`absolute block h-px w-4 bg-fg transition-transform ${open ? "-rotate-45" : "translate-y-1"}`} />
          </button>
        </div>
      </nav>

      {open && (
        <ul className="container-x flex flex-col gap-1 pb-6 md:hidden">
          {[...NAV, { label: "Resume", href: PROFILE.cv }].map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="block border-b border-line py-4 text-2xl font-medium">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
