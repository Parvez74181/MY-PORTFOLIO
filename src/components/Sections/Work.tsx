"use client";

import Link from "next/link";
import { useState } from "react";
import projects from "@data/projects";
import type { ProjectCategory } from "@/types";
import ProjectCover from "@/components/ProjectCover";
import { ArrowUpRight, Chip, Reveal, SectionHeading, Tag } from "@/components/ui";

const FILTERS: ("All" | ProjectCategory)[] = ["All", "Web App", "Mobile", "E-commerce", "Website"];
const count = (f: (typeof FILTERS)[number]) => (f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length);

export default function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="work" className="container-x scroll-mt-20 py-24">
      <SectionHeading index="01" kicker="Selected work" title="Things I've shipped" lead="Production platforms for real clients and users: assessment, education, commerce and brand sites." />

      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {FILTERS.map((f) => (
          <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>
            {f} <sup className="ml-0.5 opacity-60">{count(f)}</sup>
          </Chip>
        ))}
      </div>

      <ul className="grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => (
          <li key={p.slug}>
            <Reveal>
              <Link href={`/project/${p.slug}`} className="group block rounded-3xl border border-line bg-surface p-3 transition-colors hover:border-muted">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <ProjectCover project={p} sizes="(min-width: 768px) 560px, 100vw" />
                </div>
                <div className="flex items-start justify-between gap-4 p-4">
                  <div>
                    <p className="font-mono text-xs text-muted">
                      {String(projects.indexOf(p) + 1).padStart(2, "0")} · {p.meta}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted">{p.tagline}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.stack.slice(0, 4).map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                    <ArrowUpRight />
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
