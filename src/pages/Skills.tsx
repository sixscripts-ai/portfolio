import Section from "@/components/Section";
import { skills } from "@/data/skills";

const levelColor: Record<string, string> = {
  core: "border-phosphor text-phosphor",
  strong: "border-amber text-amber",
  working: "border-hairline text-muted",
};

export default function Skills() {
  return (
    <Section
      label="04 / Skills"
      title="Grouped by where they sit in the stack — proficiency tags are honest, not aspirational."
    >
      <div className="grid md:grid-cols-2 gap-px bg-hairline border border-hairline">
        {skills.map((g, i) => (
          <article key={g.group} className="bg-ink p-6 md:p-8">
            <p className="font-mono text-[10px] tracking-widest uppercase text-muted">
              {String(i + 1).padStart(2, "0")} / {g.group}
            </p>
            <p className="text-muted text-sm mt-2 max-w-md">{g.caption}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <span
                  key={s.name}
                  className={`font-mono text-[11px] tracking-widest uppercase border px-2 py-1 ${
                    levelColor[s.level ?? "working"]
                  }`}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-4 text-xs font-mono text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="block w-3 h-3 border border-phosphor" /> Core daily
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="block w-3 h-3 border border-amber" /> Strong working knowledge
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="block w-3 h-3 border border-hairline" /> Working / familiar
        </span>
      </div>
    </Section>
  );
}
