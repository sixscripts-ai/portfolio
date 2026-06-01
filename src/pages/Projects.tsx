import { useMemo, useState } from "react";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import type { ProjectTag } from "@/data/projects";

const FILTERS: ("All" | ProjectTag)[] = [
  "All",
  "AI",
  "RAG",
  "Agent",
  "Backend",
  "Trading",
  "Ops",
];

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible = useMemo(() => {
    if (filter === "All") return projects;
    return projects.filter((p) => p.tags.includes(filter));
  }, [filter]);

  return (
    <Section
      label="03 / Projects"
      title="Each card carries Live, GitHub, Case Study, and Architecture links plus an Evidence line."
    >
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              role="tab"
              aria-selected={active}
              className={`btn ${active ? "border-phosphor text-phosphor" : ""}`}
            >
              {f}
            </button>
          );
        })}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visible.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
