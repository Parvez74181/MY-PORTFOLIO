import Image from "next/image";
import { PROFILE, STATS } from "@data/profile";
import { ArrowUpRight, ButtonLink, Reveal } from "@/components/ui";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted">
            <span className="size-2 animate-pulse rounded-full bg-accent" />
            {PROFILE.role} · {PROFILE.location}
          </p>
          <h1 className="mt-6 text-5xl leading-[1.02] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            I build web & mobile products that <span className="text-accent">ship</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{PROFILE.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#work">
              See my work <ArrowUpRight />
            </ButtonLink>
            <ButtonLink href={PROFILE.cv} variant="ghost" external>
              Download CV
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
            <Image src="/me.jpg" alt={PROFILE.name} fill priority sizes="(min-width: 1024px) 384px, 90vw" className="object-cover" />
          </div>
          <p className="absolute -bottom-4 left-4 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs">
            <span className="text-accent">$</span> whoami → {PROFILE.short.toLowerCase()}
          </p>
        </Reveal>
      </div>

      <Reveal className="container-x mt-20">
        <dl className="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse p-5 sm:p-8">
              <dt className="mt-1 text-xs text-muted sm:text-sm">{s.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
