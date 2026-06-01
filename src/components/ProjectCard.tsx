import { Link } from "react-router-dom";
import type { Project } from "@/data/projects";
import { ArrowUpRight, Github, FileCode, GitGraph, Globe } from "lucide-react";

const iconFor: Record<string, typeof Github> = {
  Live: Globe,
  GitHub: Github,
  "Case Study": FileCode,
  Architecture: GitGraph,
  Demo: ArrowUpRight,
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative border border-hairline bg-surface p-6 hover:border-phosphor/40 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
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
        </div>
        <div className="flex flex-wrap gap-1.5 justify-end">
          {project.tags.map((t) => (
            <span
              key={t}
              className="font-mono text-[10px] tracking-widest uppercase text-muted border border-hairline px-1.5 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <h3 className="font-display text-3xl mt-4 leading-tight">{project.name}</h3>
      <p className="text-body/90 mt-3 leading-relaxed">{project.oneLiner}</p>
      <p className="mt-4 font-mono text-[11px] tracking-widest uppercase text-amber">
        Evidence
      </p>
      <p className="mt-1 text-sm text-muted leading-relaxed">{project.evidence}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span
            key={s}
            className="font-mono text-[10px] tracking-widest uppercase text-body border border-hairline px-2 py-1"
          >
            {s}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.links.map((link) => {
          const Icon = iconFor[link.label] ?? ArrowUpRight;
          const isInternal = link.href.startsWith("/");
          if (isInternal) {
            return (
              <Link key={link.label} to={link.href} className="btn">
                <Icon size={12} /> {link.label}
              </Link>
            );
          }
          return (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <Icon size={12} /> {link.label}
            </a>
          );
        })}
      </div>
    </article>
  );
}
