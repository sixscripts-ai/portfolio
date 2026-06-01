export type SkillGroup = {
  group: string;
  caption: string;
  skills: { name: string; level?: "core" | "strong" | "working" }[];
};

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    caption: "Day-to-day implementation languages.",
    skills: [
      { name: "TypeScript", level: "core" },
      { name: "JavaScript", level: "core" },
      { name: "Python", level: "core" },
      { name: "SQL", level: "strong" },
      { name: "HTML / CSS", level: "strong" },
      { name: "Bash", level: "working" },
    ],
  },
  {
    group: "Frontend",
    caption: "Interface, state, and product surface.",
    skills: [
      { name: "React 18", level: "core" },
      { name: "Next.js", level: "core" },
      { name: "Tailwind CSS", level: "core" },
      { name: "Vite", level: "strong" },
      { name: "Zustand", level: "strong" },
      { name: "Framer Motion", level: "working" },
    ],
  },
  {
    group: "Backend & Data",
    caption: "Server logic, data shape, and reliability.",
    skills: [
      { name: "Node.js", level: "core" },
      { name: "Server Actions / API routes", level: "core" },
      { name: "Postgres", level: "core" },
      { name: "FastAPI", level: "strong" },
      { name: "Express", level: "strong" },
      { name: "Turso / SQLite", level: "working" },
    ],
  },
  {
    group: "AI & Retrieval",
    caption: "Where the system thinks.",
    skills: [
      { name: "RAG pipelines", level: "core" },
      { name: "Vector stores (Pinecone, pgvector)", level: "core" },
      { name: "Agent loops + tool calling", level: "core" },
      { name: "OpenAI / Anthropic / Gemini APIs", level: "strong" },
      { name: "Ontology / knowledge graph design", level: "strong" },
      { name: "Eval harness design", level: "strong" },
    ],
  },
  {
    group: "Infra & Deployment",
    caption: "Shipping and operating real software.",
    skills: [
      { name: "Vercel", level: "core" },
      { name: "Docker", level: "strong" },
      { name: "AWS Bedrock", level: "working" },
      { name: "GitHub Actions", level: "strong" },
      { name: "Observability + logging", level: "strong" },
    ],
  },
  {
    group: "Engineering Practice",
    caption: "How I work, not just what I use.",
    skills: [
      { name: "Architecture diagrams", level: "core" },
      { name: "Schema-first design", level: "core" },
      { name: "Failure-mode mapping", level: "core" },
      { name: "Eval-driven AI quality", level: "strong" },
      { name: "Manual + automated QA", level: "strong" },
      { name: "Production readiness reviews", level: "strong" },
    ],
  },
];
