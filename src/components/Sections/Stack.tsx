import { STACK } from "@data/profile";
import { Reveal, SectionHeading } from "@/components/ui";

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-20 border-y border-line bg-surface/40 py-24">
      <div className="container-x">
        <SectionHeading index="04" kicker="Toolkit" title="What I build with" />

        <div className="divide-y divide-line border-y border-line">
          {STACK.map((row, i) => (
            <Reveal key={row.group} className="grid gap-4 py-6 md:grid-cols-[200px_1fr] md:items-center">
              <h3 className="font-mono text-xs tracking-widest text-muted uppercase">{row.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {row.items.map((it) => (
                  <li key={it} className="rounded-xl border border-line bg-bg px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent">
                    {it}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
