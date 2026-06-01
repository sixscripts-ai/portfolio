import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Section from "@/components/Section";
import TerminalPanel from "@/components/TerminalPanel";
import ProjectCard from "@/components/ProjectCard";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

const capabilities = [
  {
    title: "Autonomous Agents",
    body: "Plan, act, and self-correct loops with structured plan / tool / observation events — never hidden behind generic chat.",
  },
  {
    title: "RAG & Retrieval",
    body: "Document-grounded systems where retrieved context is inspectable and answers cite real sources.",
  },
  {
    title: "AI Knowledge Systems",
    body: "Ontology-backed retrieval that connects concepts across messy domain knowledge.",
  },
  {
    title: "Trading Intelligence",
    body: "Discretionary trading logic encoded into structured, reviewable software with decision logs.",
  },
  {
    title: "Full-Stack Deployment",
    body: "Interface through cloud — typed end-to-end, modular, and production-minded.",
  },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-hairline">
        <div className="container py-20 md:py-28 grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7 animate-rise">
            <p className="label">Build log · 2026</p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.95] mt-4">
              I build <span className="text-phosphor">full-stack AI</span>{" "}
              systems with retrieval, workflow automation, and{" "}
              <em className="not-italic underline decoration-amber decoration-2 underline-offset-[6px]">
                production-minded
              </em>{" "}
              interfaces.
            </h1>
            <p className="mt-7 text-lg md:text-xl text-body/85 max-w-2xl leading-relaxed">
              {profile.subheadline}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link to="/projects" className="btn btn-primary">
                Read the case studies <ArrowRight size={14} />
              </Link>
              <Link to="/resume" className="btn">
                View résumé
              </Link>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                GitHub <ArrowUpRight size={12} />
              </a>
            </div>
            <p className="mt-12 font-mono text-[11px] tracking-widest uppercase text-muted max-w-md">
              {profile.hiringTarget}
            </p>
          </div>
          <div className="md:col-span-5 md:mt-12 md:sticky md:top-24">
            <TerminalPanel />
            <p className="label mt-4">Stack</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {[
                "Python",
                "TypeScript",
                "React",
                "Next.js",
                "FastAPI",
                "Postgres",
                "AWS Bedrock",
                "Docker",
                "Vercel",
              ].map((s) => (
                <span
                  key={s}
                  className="font-mono text-[10px] tracking-widest uppercase text-body border border-hairline px-2 py-1"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section
        label="01 / Capabilities"
        title={<>What I build, and why each piece exists.</>}
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline">
          {capabilities.map((c, i) => (
            <article
              key={c.title}
              className="bg-ink p-6 md:p-8 group hover:bg-surface transition-colors"
            >
              <p className="font-mono text-[10px] tracking-widest uppercase text-muted">
                {String(i + 1).padStart(2, "0")} / Layer
              </p>
              <h3 className="font-display text-2xl mt-3">{c.title}</h3>
              <p className="text-body/85 mt-3 leading-relaxed">{c.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section label="02 / Featured projects" title="Evidence over hype.">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div className="mt-10">
          <Link to="/projects" className="btn">
            All projects <ArrowRight size={12} />
          </Link>
        </div>
      </Section>

      <section className="border-t border-hairline">
        <div className="container py-20 md:py-28 grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <p className="label">03 / Hire</p>
            <h2 className="font-display text-4xl md:text-6xl leading-[1.05] mt-3">
              Looking for someone who can turn AI into a working product?
            </h2>
            <p className="mt-6 text-body/85 max-w-2xl">
              I can own frontend, backend, data workflows, and AI systems
              from prototype to production — and bring evidence with the work.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end gap-3 flex-wrap">
            <Link to="/contact" className="btn btn-primary">
              Start a conversation <ArrowRight size={14} />
            </Link>
            <Link to="/resume" className="btn">
              Résumé
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
