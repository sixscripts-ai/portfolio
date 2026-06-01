import { Download, Printer } from "lucide-react";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";

export default function Resume() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div className="container py-16 md:py-24 printable">
      <div className="flex items-center justify-between flex-wrap gap-4 no-print">
        <div>
          <p className="label">05 / Résumé</p>
          <h1 className="font-display text-4xl md:text-5xl mt-2">
            One page. Evidence-driven.
          </h1>
        </div>
        <div className="flex gap-2">
          <a href="/resume.pdf" download className="btn btn-primary">
            <Download size={14} /> Download PDF
          </a>
          <button onClick={() => window.print()} className="btn">
            <Printer size={14} /> Print
          </button>
        </div>
      </div>

      <article className="mt-10 border border-hairline bg-surface p-8 md:p-12 grid md:grid-cols-12 gap-10">
        <aside className="md:col-span-4 space-y-6">
          <div>
            <p className="label">Name</p>
            <p className="font-display text-3xl mt-1 leading-tight">{profile.name}</p>
            <p className="text-muted mt-1 font-mono text-xs">{profile.location}</p>
          </div>
          <div>
            <p className="label">Contact</p>
            <ul className="mt-2 space-y-1 font-mono text-xs">
              <li>
                <a href={`mailto:${profile.email}`} className="hover:text-phosphor">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.github} className="hover:text-phosphor" target="_blank" rel="noreferrer">
                  github.com/sixscripts-ai
                </a>
              </li>
              <li>
                <a href={profile.githubAlt} className="hover:text-phosphor" target="_blank" rel="noreferrer">
                  github.com/sixscriptssoftware
                </a>
              </li>
              <li>
                <a href={profile.linkedin} className="hover:text-phosphor" target="_blank" rel="noreferrer">
                  linkedin.com/in/aaschenbrener
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="label">Headline</p>
            <p className="text-sm mt-2 leading-relaxed">{profile.headline}</p>
          </div>
          <div>
            <p className="label">Education</p>
            <p className="text-sm mt-2">
              <strong>MiraCosta College</strong>
              <br />
              <span className="text-muted">Artificial Intelligence · ongoing</span>
            </p>
          </div>
        </aside>
        <section className="md:col-span-8 space-y-10">
          <div>
            <p className="label">Summary</p>
            <p className="mt-3 leading-relaxed text-body/90">{profile.summary}</p>
          </div>

          <div>
            <p className="label">Experience</p>
            <ol className="mt-4 space-y-6">
              {experience.map((e, i) => (
                <li key={`${e.company}-${i}`}>
                  <div className="flex items-baseline justify-between flex-wrap gap-2">
                    <h3 className="font-display text-xl">
                      {e.role} · <span className="text-amber">{e.company}</span>
                    </h3>
                    <span className="font-mono text-[11px] tracking-widest uppercase text-muted">
                      {e.start} — {e.end}
                    </span>
                  </div>
                  <p className="text-sm text-body/85 mt-1 leading-relaxed">{e.summary}</p>
                  <ul className="mt-2 space-y-1 text-sm">
                    {e.achievements.map((a) => (
                      <li key={a} className="flex gap-2">
                        <span className="text-phosphor mt-2 w-1.5 h-px bg-phosphor flex-shrink-0" aria-hidden />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <p className="label">Selected projects</p>
            <ul className="mt-4 space-y-3">
              {featured.map((p) => (
                <li key={p.slug}>
                  <h3 className="font-display text-xl">{p.name}</h3>
                  <p className="text-sm text-body/85 leading-relaxed">{p.oneLiner}</p>
                  <p className="font-mono text-[11px] tracking-widest uppercase text-amber mt-1">
                    Evidence — <span className="text-muted normal-case tracking-normal">{p.evidence}</span>
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label">Skills</p>
            <div className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {skills.map((g) => (
                <div key={g.group}>
                  <p className="font-mono text-[10px] tracking-widest uppercase text-muted">{g.group}</p>
                  <p className="text-body/90 mt-1 leading-relaxed">
                    {g.skills.map((s) => s.name).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </article>

      <p className="mt-6 text-xs font-mono text-muted no-print">
        PDF version is available via the Download button. If the file is missing,
        use the Print button to export a clean document.
      </p>
    </div>
  );
}
