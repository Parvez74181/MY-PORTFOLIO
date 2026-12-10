"use client";

import { useState } from "react";
import { EDUCATION, EXPERIENCE, PROFILE } from "@data/profile";
import { ButtonLink, Chip, Reveal, SectionHeading } from "@/components/ui";

const TRACKS = { Experience: EXPERIENCE, Education: EDUCATION } as const;
type Track = keyof typeof TRACKS;

export default function Career() {
  const [track, setTrack] = useState<Track>("Experience");

  return (
    <section id="career" className="scroll-mt-20 border-y border-line bg-surface/40 py-24">
      <div className="container-x">
        <SectionHeading index="02" kicker="Career" title="Where I've worked">
          <ButtonLink href={PROFILE.cv} variant="ghost" external>
            Download CV
          </ButtonLink>
        </SectionHeading>

        <div className="mb-10 flex gap-2" role="group" aria-label="Career track">
          {(Object.keys(TRACKS) as Track[]).map((t) => (
            <Chip key={t} active={track === t} onClick={() => setTrack(t)}>
              {t} <sup className="ml-0.5 opacity-60">{TRACKS[t].length}</sup>
            </Chip>
          ))}
        </div>

        <ol className="relative border-l border-line">
          {TRACKS[track].map((item, i) => (
            <li key={item.title} className="relative pb-12 pl-8 last:pb-0 md:pl-12">
              <span className={`absolute top-1.5 -left-[5px] size-2.5 rounded-full ${item.badge ? "bg-accent ring-4 ring-accent/20" : "bg-muted"}`} />
              <Reveal className="grid gap-3 md:grid-cols-[220px_1fr] md:gap-10">
                <p className="font-mono text-xs tracking-wide text-muted uppercase">
                  {item.period}
                  {item.badge && <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-bg">{item.badge}</span>}
                </p>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.title}</h3>
                  <p className="mt-1 text-muted">{item.org}</p>
                  {item.points && (
                    <ul className="mt-4 space-y-2 text-sm text-fg/80">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex gap-3">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
