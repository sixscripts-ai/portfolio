import Section from "@/components/Section";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <Section
      label="02 / Experience"
      title="Work, study, and shipped projects in chronological order."
    >
      <ol className="relative border-l border-hairline pl-8 space-y-12">
        {experience.map((e, i) => (
          <li key={`${e.company}-${i}`} className="relative">
            <span className="absolute -left-[37px] top-2 w-2 h-2 bg-phosphor" aria-hidden />
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <p className="font-mono text-[11px] tracking-widest uppercase text-muted">
                {e.start} — {e.end}
              </p>
              {e.location && (
                <p className="font-mono text-[11px] tracking-widest uppercase text-muted">
                  · {e.location}
                </p>
              )}
            </div>
            <h3 className="font-display text-3xl mt-2 leading-tight">
              {e.role}
              <span className="text-muted"> · </span>
              <span className="text-amber">{e.company}</span>
            </h3>
            <p className="mt-3 text-body/85 max-w-3xl leading-relaxed">{e.summary}</p>
            <ul className="mt-5 space-y-2 max-w-3xl">
              {e.achievements.map((a) => (
                <li key={a} className="flex gap-3 text-body/90 leading-relaxed">
                  <span className="text-phosphor mt-2 w-2 h-px bg-phosphor flex-shrink-0" aria-hidden />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
            {e.stack && (
              <div className="mt-5 flex flex-wrap gap-2">
                {e.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-[10px] tracking-widest uppercase text-body border border-hairline px-2 py-1"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
