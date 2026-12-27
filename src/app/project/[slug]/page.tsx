import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import projects from "@data/projects";
import ProjectCover from "@/components/ProjectCover";
import { ArrowUpRight, ButtonLink, Reveal, Tag } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  const blocks = [
    { title: "Highlights", items: p.highlights },
    { title: "Challenges", items: p.challenges },
    { title: "Solutions", items: p.solutions },
  ];

  return (
    <article className="container-x pt-28 pb-24 md:pt-36">
      <Reveal>
        <Link href="/#work" className="font-mono text-xs text-muted transition-colors hover:text-accent">
          ← All work
        </Link>
        <p className="mt-8 font-mono text-xs tracking-widest text-muted uppercase">
          <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> // {p.meta}
        </p>
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
              {p.title}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-4 text-xl text-muted">{p.tagline}</p>
          </div>
          {p.url && (
            <ButtonLink href={p.url} external>
              {p.url.includes("play.google.com") ? "View on Google Play" : "Visit live site"} <ArrowUpRight />
            </ButtonLink>
          )}
        </div>
      </Reveal>

      <Reveal className="relative mt-12 aspect-video overflow-hidden rounded-3xl border border-line">
        <ProjectCover project={p} sizes="(min-width: 1152px) 1152px, 100vw" priority />
      </Reveal>

      <div className="mt-16 grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className="font-mono text-xs tracking-widest text-muted uppercase">Overview</h2>
        <p className="text-xl leading-relaxed">{p.summary}</p>
      </div>

      <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
        {blocks.map((b) => (
          <section key={b.title} className="bg-bg p-8">
            <h2 className="font-mono text-xs tracking-widest text-accent uppercase">{b.title}</h2>
            <ul className="mt-6 space-y-3 text-sm text-fg/85">
              {b.items.map((it) => (
                <li key={it} className="flex gap-3">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                  {it}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className="font-mono text-xs tracking-widest text-muted uppercase">Why this stack</h2>
        <dl className="divide-y divide-line border-y border-line">
          {p.decisions.map((d) => (
            <div key={d.choice} className="grid gap-2 py-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
              <dt className="font-medium">{d.choice}</dt>
              <dd className="text-sm leading-relaxed text-muted">{d.why}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className="font-mono text-xs tracking-widest text-muted uppercase">Stack</h2>
        <div className="flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
      </div>

      <Link href={`/project/${next.slug}`} className="group mt-24 flex items-center justify-between gap-6 border-t border-line pt-10">
        <div>
          <p className="font-mono text-xs tracking-widest text-muted uppercase">Next project</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:text-5xl">{next.title}</p>
        </div>
        <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
          <ArrowUpRight className="size-5" />
        </span>
      </Link>
    </article>
  );
}
