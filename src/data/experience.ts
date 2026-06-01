export type Experience = {
  role: string;
  company: string;
  start: string;
  end: string;
  location?: string;
  summary: string;
  achievements: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    role: "Founder & Lead Engineer",
    company: "Six Scripts Software",
    start: "2024",
    end: "Present",
    location: "Remote",
    summary:
      "Independent studio shipping full-stack AI products — retrieval systems, agent tooling, and operational software — from architecture through deployment.",
    achievements: [
      "Designed and shipped ICT Knowledge Engine: ontology-backed retrieval system with stored eval cases and source-grounded answers.",
      "Built GhostSSH agent platform with structured plan/tool/observation steps and Postgres-backed session history.",
      "Modeled Aqentix inventory operations stack: schema, server-side validation, audit logs, and reorder-threshold queries.",
      "Standardized engineering practice across projects: architecture diagrams, schema evidence, eval harness, and failure-handling notes.",
    ],
    stack: ["Next.js", "TypeScript", "Postgres", "Vector DB", "Agent loops"],
  },
  {
    role: "AI Engineering Student",
    company: "MiraCosta College",
    start: "2024",
    end: "Present",
    location: "Oceanside, CA",
    summary:
      "Pursuing an Artificial Intelligence degree while building production-minded systems alongside coursework.",
    achievements: [
      "Translates academic foundations into shipped projects rather than coursework artifacts.",
      "Focus areas: retrieval systems, agentic workflows, evaluation methodology.",
    ],
  },
  {
    role: "Independent Developer",
    company: "Self-directed projects",
    start: "2022",
    end: "2024",
    location: "San Diego, CA",
    summary:
      "Built foundational full-stack and data-pipeline projects that informed the studio's current focus on evidence-driven AI engineering.",
    achievements: [
      "Designed early versions of trading-analysis and knowledge-graph tooling that became today's DiveAI and ICT Knowledge Engine.",
      "Worked across React, Node.js, Python, and Postgres to ship usable product surfaces.",
      "Established a habit of treating failure modes and data shape as first-class design concerns.",
    ],
    stack: ["React", "Node.js", "Python", "Postgres"],
  },
];
