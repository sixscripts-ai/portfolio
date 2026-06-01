import Section from "@/components/Section";
import { profile } from "@/data/profile";

const principles = [
  {
    title: "Architecture-first",
    body: "Every project includes a diagram showing how the user input becomes structured outputs. If a system can't be drawn, it's not yet designed.",
  },
  {
    title: "Source-grounding",
    body: "Retrieval and answer generation are kept separate. Answers cite real context. Hallucinations are treated as a failure mode, not a tradeoff.",
  },
  {
    title: "Failure-aware",
    body: "Failure states are first-class events. Empty results, timeouts, and unsupported answers must be visible to users — not hidden behind generic UI.",
  },
  {
    title: "Evidence over hype",
    body: "Schemas, evals, tests, and audit logs prove a system works. A demo isn't a system; structured proof is.",
  },
];

export default function About() {
  return (
    <>
      <Section label="01 / About" title="A short, honest version.">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-8 space-y-6 text-lg leading-relaxed text-body/90">
            <p>{profile.summary}</p>
            <p>
              I treat the portfolio as a build log. Each project ships with
              architecture diagrams, schema evidence, eval cases where relevant,
              and explicit failure handling. The point isn't to look more
              AI-heavy — it's to be trustworthy as a builder.
            </p>
            <p>
              I'm currently focused on retrieval systems, agent loops, and
              full-stack operational software. I work best when I can own the
              whole system: interface, data layer, retrieval, agent flow, and
              deployment.
            </p>
          </div>
          <aside className="md:col-span-4 border border-hairline bg-surface p-6 self-start">
            <p className="label">Quick facts</p>
            <dl className="mt-4 space-y-3 font-mono text-xs">
              <div className="flex justify-between gap-4">
                <dt className="text-muted uppercase tracking-widest">Location</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted uppercase tracking-widest">School</dt>
                <dd>MiraCosta College · AI</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted uppercase tracking-widest">Studio</dt>
                <dd>Six Scripts Software</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted uppercase tracking-widest">Status</dt>
                <dd className="text-phosphor">Open to roles</dd>
              </div>
            </dl>
          </aside>
        </div>
      </Section>

      <Section label="02 / Working principles" title="How I work, not just what I use.">
        <div className="grid md:grid-cols-2 gap-px bg-hairline border border-hairline">
          {principles.map((p, i) => (
            <article key={p.title} className="bg-ink p-6 md:p-8">
              <p className="font-mono text-[10px] tracking-widest uppercase text-muted">
                {String(i + 1).padStart(2, "0")} / Principle
              </p>
              <h3 className="font-display text-2xl mt-3">{p.title}</h3>
              <p className="text-body/85 mt-3 leading-relaxed">{p.body}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
