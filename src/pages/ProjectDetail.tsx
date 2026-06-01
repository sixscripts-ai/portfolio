import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Github, Globe } from "lucide-react";
import Mermaid from "@/components/Mermaid";
import CodeBlock from "@/components/CodeBlock";
import { getProjectBySlug } from "@/data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project || !project.caseStudy) {
    return (
      <div className="container py-32 text-center">
        <p className="label">404</p>
        <h1 className="font-display text-5xl mt-3">Case study not found.</h1>
        <Link to="/projects" className="btn mt-8 inline-flex">
          <ArrowLeft size={12} /> Back to projects
        </Link>
      </div>
    );
  }

  const cs = project.caseStudy;
  const live = project.links.find((l) => l.label === "Live");
  const repo = project.links.find((l) => l.label === "GitHub");

  return (
    <article className="container py-16 md:py-24">
      <Link to="/projects" className="font-mono text-[11px] tracking-widest uppercase text-muted hover:text-phosphor inline-flex items-center gap-2">
        <ArrowLeft size={12} /> All projects
      </Link>
      <header className="mt-6 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full ${
                project.status === "active"
                  ? "bg-phosphor"
                  : project.status === "shipped"
                  ? "bg-amber"
                  : "bg-muted"
              }`}
              aria-hidden
            />
            <span className="font-mono text-[10px] tracking-widest uppercase text-muted">
              {project.status}
            </span>
            {project.tags.map((t) => (
              <span
                key={t}
                className="font-mono text-[10px] tracking-widest uppercase text-muted border border-hairline px-1.5 py-0.5"
              >
                {t}
              </span>
            ))}
          </div>
          <h1 className="font-display text-5xl md:text-7xl mt-4 leading-[0.98]">
            {project.name}
          </h1>
          <p className="mt-5 text-lg text-body/85 max-w-2xl leading-relaxed">
            {project.oneLiner}
          </p>
        </div>
        <aside className="lg:col-span-4 border border-hairline bg-surface p-6 self-start">
          <p className="label">Stack</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {project.stack.map((s) => (
              <span
                key={s}
                className="font-mono text-[10px] tracking-widest uppercase text-body border border-hairline px-2 py-1"
              >
                {s}
              </span>
            ))}
          </div>
          <p className="label mt-6">Links</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {live && (
              <a className="btn" href={live.href} target="_blank" rel="noreferrer">
                <Globe size={12} /> Live <ArrowUpRight size={10} />
              </a>
            )}
            {repo && (
              <a className="btn" href={repo.href} target="_blank" rel="noreferrer">
                <Github size={12} /> Repo <ArrowUpRight size={10} />
              </a>
            )}
          </div>
        </aside>
      </header>

      <Block label="01 / Problem">
        <p className="text-body/90 max-w-3xl leading-relaxed">{cs.problem}</p>
      </Block>

      <Block label="02 / What I owned">
        <ul className="grid md:grid-cols-2 gap-3 max-w-3xl">
          {cs.owned.map((o) => (
            <li key={o} className="flex gap-3 leading-relaxed">
              <span className="text-phosphor mt-2 w-2 h-px bg-phosphor flex-shrink-0" aria-hidden />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block label="03 / Architecture" id="architecture">
        <Mermaid chart={cs.diagram} id={project.slug} />
      </Block>

      <Block label="04 / Core technical decisions">
        <div className="grid md:grid-cols-2 gap-px bg-hairline border border-hairline">
          {cs.decisions.map((d, i) => (
            <article key={d.title} className="bg-ink p-6">
              <p className="font-mono text-[10px] tracking-widest uppercase text-muted">
                {String(i + 1).padStart(2, "0")} / Decision
              </p>
              <h3 className="font-display text-xl mt-2">{d.title}</h3>
              <p className="text-body/85 mt-2 leading-relaxed">{d.reason}</p>
            </article>
          ))}
        </div>
      </Block>

      {cs.schema && cs.schema.length > 0 && (
        <Block label="05 / Schema & evidence">
          <div className="space-y-5">
            {cs.schema.map((s, i) => (
              <CodeBlock key={i} code={s.code} language={s.language} caption={s.caption} />
            ))}
          </div>
        </Block>
      )}

      <Block label="06 / Implementation proof">
        <ul className="grid md:grid-cols-2 gap-3 max-w-3xl">
          {cs.proof.map((p) => (
            <li key={p} className="flex gap-3 leading-relaxed">
              <span className="text-amber mt-2 w-2 h-px bg-amber flex-shrink-0" aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block label="07 / Failure handling">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="label">Cases handled</p>
            <ul className="mt-3 space-y-2">
              {cs.failureCases.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed">
                  <span className="text-danger mt-2 w-2 h-px bg-danger flex-shrink-0" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Fallback behavior</p>
            <ul className="mt-3 space-y-2">
              {cs.fallbacks.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed">
                  <span className="text-phosphor mt-2 w-2 h-px bg-phosphor flex-shrink-0" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <Block label="08 / Verification">
        <ul className="grid md:grid-cols-2 gap-3 max-w-3xl">
          {cs.verification.map((v) => (
            <li key={v} className="flex gap-3 leading-relaxed">
              <span className="text-phosphor mt-2 w-2 h-px bg-phosphor flex-shrink-0" aria-hidden />
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block label="09 / What I'd improve next">
        <ul className="grid md:grid-cols-2 gap-3 max-w-3xl">
          {cs.improvements.map((v) => (
            <li key={v} className="flex gap-3 leading-relaxed">
              <span className="text-amber mt-2 w-2 h-px bg-amber flex-shrink-0" aria-hidden />
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </Block>

      {cs.engineeringNote && (
        <Block label="10 / Engineering note">
          <article className="border border-hairline bg-surface p-6 md:p-8 max-w-3xl">
            <h3 className="font-display text-2xl">{cs.engineeringNote.title}</h3>
            <p className="text-body/85 mt-4 leading-relaxed">{cs.engineeringNote.body}</p>
          </article>
        </Block>
      )}
    </article>
  );
}

function Block({
  label,
  id,
  children,
}: {
  label: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="mt-20 md:mt-24">
      <p className="label">{label}</p>
      <div className="mt-5">{children}</div>
    </section>
  );
}
