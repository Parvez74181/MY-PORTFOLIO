import { SERVICES } from "@data/profile";
import { Reveal, SectionHeading, Tag } from "@/components/ui";

export default function Services() {
  return (
    <section id="services" className="container-x scroll-mt-20 py-24">
      <SectionHeading index="03" kicker="What I do" title="From schema to store release" lead="I own features end to end, so nothing gets lost between the database, the API and the screen." />

      <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
        {SERVICES.map((s, i) => (
          <li key={s.title} className="bg-bg">
            <Reveal className="group flex h-full flex-col p-8 transition-colors hover:bg-surface">
              <p className="flex justify-between font-mono text-xs text-muted">
                <span>{String(i + 1).padStart(2, "0")} / {String(SERVICES.length).padStart(2, "0")}</span>
                <span className="tracking-widest text-accent uppercase">{s.tag}</span>
              </p>
              <h3 className="mt-10 text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 flex-1 text-muted">{s.body}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <Tag key={it}>{it}</Tag>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
