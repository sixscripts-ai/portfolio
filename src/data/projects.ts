export type ProjectTag = "AI" | "RAG" | "Backend" | "Trading" | "Ops" | "Agent";

export type ProjectLink = {
  label: "Live" | "GitHub" | "Case Study" | "Architecture" | "Demo";
  href: string;
};

export type SchemaBlock = {
  language: "sql" | "ts" | "json" | "bash" | "md";
  code: string;
  caption?: string;
};

export type CaseStudy = {
  problem: string;
  owned: string[];
  diagram: string; // mermaid source
  decisions: { title: string; reason: string }[];
  proof: string[];
  schema?: SchemaBlock[];
  failureCases: string[];
  fallbacks: string[];
  verification: string[];
  improvements: string[];
  engineeringNote?: { title: string; body: string };
};

export type Project = {
  slug: string;
  name: string;
  oneLiner: string;
  evidence: string;
  stack: string[];
  tags: ProjectTag[];
  status: "shipped" | "active" | "archived";
  links: ProjectLink[];
  featured?: boolean;
  caseStudy?: CaseStudy;
};

export const projects: Project[] = [
  {
    slug: "ghostssh",
    name: "GhostSSH",
    oneLiner:
      "Agentic terminal assistant focused on safe command execution, workflow planning, and failure-aware developer tooling.",
    evidence:
      "Architecture diagram, agent loop, tool execution logs, command history schema, failure-handling notes.",
    stack: ["Next.js", "TypeScript", "Postgres", "Agent loop", "Tool calling"],
    tags: ["AI", "Agent", "Backend"],
    status: "active",
    featured: true,
    links: [
      { label: "Live", href: "https://ghostssh.vercel.app/" },
      { label: "GitHub", href: "https://github.com/sixscripts-ai/ghostssh" },
      { label: "Case Study", href: "/projects/ghostssh" },
      { label: "Architecture", href: "/projects/ghostssh#architecture" },
    ],
    caseStudy: {
      problem:
        "Command-line work often requires switching between documentation, terminal output, debugging steps, and mental state tracking. GhostSSH explores how an agentic interface can help users plan, execute, and recover from terminal workflows without hiding the underlying system behavior.",
      owned: [
        "Frontend terminal interface and user flows",
        "Server actions / API route layer",
        "Command + agent step database design",
        "Agent planning, tool execution, and observation loop",
        "Error states and failure recovery",
        "Manual QA + smoke testing",
        "Deployment and production-readiness notes",
      ],
      diagram: `flowchart TD
  U["User"] --> UI["Next.js UI / Terminal Interface"]
  UI --> SA["Server Actions or API Routes"]
  SA --> VAL["Command + Input Validation"]
  VAL --> AGENT["Agent Planning Layer"]
  AGENT --> TOOLS["Tool Execution Layer"]
  TOOLS --> SHELL["Shell / SSH Session"]
  SHELL --> OUT["Command Output"]
  OUT --> PARSE["Output Parser"]
  PARSE --> AGENT
  AGENT --> LOGS["Execution Logs"]
  AGENT --> UI
  SA --> DB["Postgres"]
  DB --> HIST["Session + Command History"]
  HIST --> UI`,
      decisions: [
        {
          title: "Plan / Execute / Observe split",
          reason:
            "Separating the agent loop from tool execution allows commands to be validated and inspected before they touch the shell.",
        },
        {
          title: "Structured execution history",
          reason:
            "Terminal output is stored as structured events so users can replay and debug workflows instead of re-reading raw logs.",
        },
        {
          title: "Failure as a first-class event",
          reason:
            "Errors are agent-loop events with a type, not generic toast messages — surfaces context for recovery.",
        },
      ],
      proof: [
        "Agent plan rendered before execution",
        "Tool call payload captured per step",
        "Terminal stdout/stderr stored as separate streams",
        "Failed command recovery flow",
        "Session history index by user",
        "Error boundary fallback UI",
      ],
      schema: [
        {
          language: "sql",
          caption: "Sessions, commands, outputs, and agent steps",
          code: `create table ghost_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  title text not null,
  status text not null check (status in ('active', 'completed', 'failed')),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table ghost_commands (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references ghost_sessions(id) on delete cascade,
  command text not null,
  working_directory text,
  status text not null check (status in ('pending', 'running', 'success', 'failed', 'blocked')),
  exit_code integer,
  started_at timestamp with time zone,
  completed_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

create table ghost_command_outputs (
  id uuid primary key default gen_random_uuid(),
  command_id uuid not null references ghost_commands(id) on delete cascade,
  stream text not null check (stream in ('stdout', 'stderr', 'system')),
  content text not null,
  created_at timestamp with time zone default now()
);

create table ghost_agent_steps (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references ghost_sessions(id) on delete cascade,
  step_type text not null check (step_type in ('plan', 'tool_call', 'observation', 'final', 'error')),
  content jsonb not null,
  created_at timestamp with time zone default now()
);

create index ghost_commands_session_idx on ghost_commands(session_id);
create index ghost_outputs_command_idx on ghost_command_outputs(command_id);
create index ghost_agent_steps_session_idx on ghost_agent_steps(session_id);`,
        },
      ],
      failureCases: [
        "Unsafe or ambiguous commands",
        "Tool execution failure",
        "Timeout during shell execution",
        "Empty terminal output",
        "Unexpected command result",
        "Agent drift away from the user's intent",
      ],
      fallbacks: [
        "Block execution and surface the validation reason",
        "Preserve plan + observation history for retry",
        "Bound shell timeouts and report explicitly",
        "Avoid unsupported model claims when output is empty",
        "Allow user to inject correction step into the loop",
      ],
      verification: [
        "Unit tests for command parser and validation",
        "Integration tests for session + command persistence",
        "E2E smoke test: open session, run safe command, view history",
        "Manual QA covering blocked, failed, and recovered runs",
      ],
      improvements: [
        "Automated eval harness on agent plans",
        "Tracing across plan / tool / observation events",
        "Role-based permissions on session sharing",
        "Background retry of transient tool failures",
      ],
      engineeringNote: {
        title: "How GhostSSH handles agent drift",
        body: "GhostSSH reduces agent drift by separating planning, execution, and observation into distinct steps. The agent cannot simply claim that work was completed; each action must be represented as a command, tool call, observation, or error event. This makes the workflow easier to inspect and creates a record that can be debugged when the model makes a poor decision.",
      },
    },
  },
  {
    slug: "ict-knowledge-engine",
    name: "ICT Knowledge Engine",
    oneLiner:
      "Ontology-backed retrieval system for source-grounded answers, structured knowledge discovery, and eval-driven AI quality checks.",
    evidence:
      "Retrieval architecture, source-grounding flow, eval harness, sample test cases, failure handling for unsupported answers.",
    stack: ["Next.js", "TypeScript", "Vector DB", "Ontology graph", "OpenAI / Gemini"],
    tags: ["AI", "RAG"],
    status: "shipped",
    featured: true,
    links: [
      { label: "Live", href: "https://ict-knowledge-engine.vercel.app/" },
      {
        label: "GitHub",
        href: "https://github.com/sixscriptssoftware/ict-knowledge-engine",
      },
      { label: "Case Study", href: "/projects/ict-knowledge-engine" },
      { label: "Architecture", href: "/projects/ict-knowledge-engine#architecture" },
    ],
    caseStudy: {
      problem:
        "Domain knowledge is often scattered across documents, pages, notes, and inconsistent terminology. ICT Knowledge Engine organizes that information into a retrieval workflow so users can ask questions and receive grounded answers with supporting evidence.",
      owned: [
        "Ingestion pipeline + ontology design",
        "Vector store wiring and retriever logic",
        "Context building and prompt design",
        "Source-grounding and citation surface",
        "Eval harness with stored test cases",
        "Failure handling for unsupported answers",
      ],
      diagram: `flowchart TD
  U["User"] --> UI["Search / Chat UI"]
  UI --> API["Next.js API Route or Server Action"]
  API --> QUERY["Query Normalization"]
  QUERY --> RETRIEVE["Retriever"]
  RETRIEVE --> VDB["Vector Store"]
  RETRIEVE --> GRAPH["Ontology / Graph Layer"]
  VDB --> RANK["Ranking + Context Builder"]
  GRAPH --> RANK
  RANK --> LLM["LLM Answer Generator"]
  LLM --> VERIFY["Source + Citation Check"]
  VERIFY --> UI
  API --> EVALS["Eval Harness"]
  API --> LOGS["Query Logs"]`,
      decisions: [
        {
          title: "Retrieval separated from generation",
          reason:
            "Retrieved context can be inspected independently — easier to debug bad answers and reuse retrieval for evals.",
        },
        {
          title: "Ontology-backed structure",
          reason:
            "Connecting concepts via a graph improves consistency over pure nearest-neighbor similarity, especially for domain jargon.",
        },
        {
          title: "Stored eval cases",
          reason:
            "Evaluation cases live outside the app so answer quality can be checked repeatedly across model and prompt changes.",
        },
      ],
      proof: [
        "Example question with retrieved chunks visible",
        "Final answer with linked sources",
        "Eval result markdown export",
        "Failed retrieval case with explicit fallback",
        "Ontology view of related concepts",
      ],
      schema: [
        {
          language: "json",
          caption: "evals/test-cases.json",
          code: `[
  {
    "id": "ict-001",
    "question": "What does the system say about [topic]?",
    "expected_answer_contains": ["[required concept]", "[required source or fact]"],
    "expected_sources": ["[source-id-or-title]"],
    "category": "retrieval-grounding"
  },
  {
    "id": "ict-002",
    "question": "How are [concept A] and [concept B] related?",
    "expected_answer_contains": ["[relationship]"],
    "expected_sources": ["[source-id-or-title]"],
    "category": "ontology-linking"
  },
  {
    "id": "ict-003",
    "question": "Ask a question with no available source support.",
    "expected_answer_contains": ["I do not have enough source context"],
    "expected_sources": [],
    "category": "failure-handling"
  }
]`,
        },
        {
          language: "ts",
          caption: "evals/run-evals.ts (excerpt)",
          code: `function scoreAnswer(testCase: TestCase, answer: string, sources: string[]) {
  const answerLower = answer.toLowerCase();
  const matchedAnswerTerms = testCase.expected_answer_contains.filter((term) =>
    answerLower.includes(term.toLowerCase())
  );
  const matchedSources = testCase.expected_sources.filter((source) =>
    sources.some((actual) => actual.toLowerCase().includes(source.toLowerCase()))
  );
  const totalChecks =
    testCase.expected_answer_contains.length + testCase.expected_sources.length;
  const matchedChecks = matchedAnswerTerms.length + matchedSources.length;
  const score = totalChecks === 0 ? 1 : matchedChecks / totalChecks;
  return {
    passed: score >= 0.8,
    score,
    failureReason:
      score >= 0.8 ? undefined : \`Matched \${matchedChecks}/\${totalChecks} expected checks.\`,
  };
}`,
        },
      ],
      failureCases: [
        "No relevant sources found",
        "Conflicting retrieved sources",
        "Low-confidence retrieval",
        "Unsupported answer generation",
        "Outdated or missing source content",
      ],
      fallbacks: [
        "Refuse with an explicit limitation message",
        "Surface retrieved sources alongside the answer",
        "Log the failure category for eval review",
        "Provide retry / rephrase suggestion",
      ],
      verification: [
        "Stored eval cases run on each release",
        "Manual QA pass for source-grounding edge cases",
        "Unit tests for retrieval ranking",
      ],
      improvements: [
        "Larger eval dataset and category coverage",
        "Per-source confidence weighting",
        "Adaptive context window sizing",
        "Better long-form citation rendering",
      ],
      engineeringNote: {
        title: "How ICT Knowledge Engine structures ontology-backed retrieval",
        body: "ICT Knowledge Engine improves retrieval quality by combining semantic search with structured relationships between concepts. Instead of relying only on nearest-neighbor similarity, the system uses ontology relationships to connect terms, topics, and source context. This makes answers more consistent and easier to verify.",
      },
    },
  },
  {
    slug: "aqentix",
    name: "Aqentix",
    oneLiner:
      "Inventory operations platform showing database design, reorder logic, structured workflows, and production-minded UI states.",
    evidence:
      "Postgres schema, reorder query, supplier/item relationships, audit logs, dashboard states.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Postgres", "Server actions"],
    tags: ["Backend", "Ops", "AI"],
    status: "shipped",
    featured: true,
    links: [
      { label: "GitHub", href: "https://github.com/sixscripts-ai/alphaxai" },
      { label: "Case Study", href: "/projects/aqentix" },
      { label: "Architecture", href: "/projects/aqentix#architecture" },
    ],
    caseStudy: {
      problem:
        "Inventory-heavy workflows require accurate stock tracking, reorder decisions, supplier visibility, and clear operational state. Aqentix focuses on modeling those workflows in a way that is understandable to users and maintainable in the backend.",
      owned: [
        "Database schema design and migrations",
        "Server-side validation layer",
        "Reorder logic and threshold queries",
        "Audit log and stock movement tracking",
        "Dashboard UI states (loading, empty, error, success)",
      ],
      diagram: `flowchart TD
  U["User"] --> UI["Next.js Dashboard"]
  UI --> SA["Server Actions / API Routes"]
  SA --> AUTH["Auth + Role Checks"]
  SA --> VAL["Server-Side Validation"]
  VAL --> DB["Postgres"]
  DB --> ITEMS["Items"]
  DB --> SUPPLIERS["Suppliers"]
  DB --> INVENTORY["Inventory Levels"]
  DB --> ORDERS["Purchase Orders"]
  DB --> AUDIT["Audit Logs"]
  SA --> JOBS["Scheduled Reorder Checks"]
  JOBS --> DB
  SA --> LOGS["Error + Activity Logs"]`,
      decisions: [
        {
          title: "Items, stock levels, and movements modeled separately",
          reason:
            "Keeps reorder logic computable from data instead of UI state — supports multi-location and audit trails.",
        },
        {
          title: "Server-side validation before stock transitions",
          reason:
            "Prevents invalid quantities from reaching the database, even when called from internal jobs.",
        },
        {
          title: "Audit log with before/after state",
          reason:
            "Operational changes need a paper trail for trust and rollback.",
        },
      ],
      proof: [
        "Inventory dashboard with reorder badges",
        "Item detail page with supplier link",
        "Reorder threshold query (below)",
        "Stock movement history",
        "Audit log viewer",
      ],
      schema: [
        {
          language: "sql",
          caption: "Core inventory schema",
          code: `create table inventory_items (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  supplier_id uuid references suppliers(id),
  sku text not null,
  name text not null,
  reorder_point integer not null default 0,
  reorder_quantity integer not null default 0,
  unit_cost numeric(12, 2),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  unique (organization_id, sku)
);

create table inventory_stock_levels (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references inventory_items(id) on delete cascade,
  location_id uuid not null references inventory_locations(id) on delete cascade,
  quantity_on_hand integer not null default 0,
  quantity_reserved integer not null default 0,
  updated_at timestamp with time zone default now(),
  unique (item_id, location_id),
  check (quantity_on_hand >= 0),
  check (quantity_reserved >= 0)
);

create table stock_movements (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references inventory_items(id) on delete cascade,
  location_id uuid not null references inventory_locations(id) on delete cascade,
  movement_type text not null check (movement_type in ('receive', 'adjust', 'reserve', 'release', 'consume')),
  quantity integer not null,
  reason text,
  created_by uuid,
  created_at timestamp with time zone default now()
);`,
        },
        {
          language: "sql",
          caption: "Items below reorder point",
          code: `select
  i.id, i.sku, i.name, i.reorder_point, i.reorder_quantity,
  coalesce(sum(s.quantity_on_hand - s.quantity_reserved), 0) as available_quantity
from inventory_items i
left join inventory_stock_levels s on s.item_id = i.id
where i.organization_id = $1
group by i.id
having coalesce(sum(s.quantity_on_hand - s.quantity_reserved), 0) <= i.reorder_point
order by available_quantity asc;`,
        },
      ],
      failureCases: [
        "Invalid stock transition (negative quantity)",
        "Concurrent updates to the same stock level",
        "Missing supplier for an item that needs reorder",
        "Permission failure on cross-organization data",
      ],
      fallbacks: [
        "Reject transition with check constraint + clear API error",
        "Optimistic locking with updated_at compare",
        "Surface missing-supplier warning in UI before reorder",
        "Auth-scoped queries enforced at server-action layer",
      ],
      verification: [
        "Unit tests on reorder calculation helpers",
        "Integration tests on stock-movement server actions",
        "Manual QA: empty / loading / error / success states for dashboard",
      ],
      improvements: [
        "Background reorder job with retry + backoff",
        "Supplier reliability metrics over time",
        "Multi-tenant role hardening",
        "Forecasted stock-out projections",
      ],
      engineeringNote: {
        title: "How Aqentix models inventory reorder logic",
        body: "Aqentix separates inventory items, stock levels, suppliers, and purchase orders so reorder logic can be computed from structured data rather than hardcoded UI state. The system can calculate available quantity, compare it against reorder thresholds, and generate clear operational recommendations that users can inspect before acting.",
      },
    },
  },
  {
    slug: "campus-compass",
    name: "Campus Compass",
    oneLiner:
      "Source-grounded campus assistant with retrieval, citation-aware answers, and practical student-facing UX.",
    evidence:
      "Retrieval diagram, source indexing flow, no-answer fallback, manual QA checklist, campus-specific examples.",
    stack: ["Next.js", "React", "Pinecone", "OpenAI"],
    tags: ["AI", "RAG"],
    status: "shipped",
    links: [
      { label: "Case Study", href: "/projects/campus-compass" },
      { label: "Architecture", href: "/projects/campus-compass#architecture" },
    ],
    caseStudy: {
      problem:
        "Campus information is often spread across many pages, documents, offices, and policies. Campus Compass helps users ask natural-language questions and receive answers grounded in campus-specific source material.",
      owned: [
        "Source ingestion + indexing flow",
        "Retriever and context builder",
        "Source-aware answer generator + refusal logic",
        "Question logs for manual QA",
        "Student-facing chat UI",
      ],
      diagram: `flowchart TD
  U["Student / Campus User"] --> UI["Next.js Chat/Search UI"]
  UI --> API["Server Actions / API Routes"]
  API --> AUTH["Optional Auth / Session Context"]
  API --> QUERY["Query Processing"]
  QUERY --> RETRIEVER["Campus Retriever"]
  RETRIEVER --> VDB["Vector Store"]
  RETRIEVER --> SOURCES["Campus Source Index"]
  VDB --> CONTEXT["Context Builder"]
  SOURCES --> CONTEXT
  CONTEXT --> LLM["Grounded Answer Generator"]
  LLM --> GUARD["Source Check + Refusal Logic"]
  GUARD --> UI
  API --> LOGS["Question + Retrieval Logs"]
  LOGS --> EVALS["Manual QA / Evals"]`,
      decisions: [
        {
          title: "Verified campus sources prioritized over model knowledge",
          reason:
            "Accuracy matters for student workflows — the system must not invent policies.",
        },
        {
          title: "Refusal path for weak retrieval",
          reason:
            "When supporting context is missing, the assistant says so explicitly instead of hallucinating.",
        },
      ],
      proof: [
        "Example campus question + retrieved source",
        "Final answer with source links",
        "No-answer fallback message",
        "Manual QA log",
      ],
      failureCases: [
        "Outdated campus document",
        "Conflicting policies across sources",
        "User question outside campus scope",
        "Empty retrieval result set",
      ],
      fallbacks: [
        "Surface the most recent verified source",
        "Show conflict and ask user to clarify",
        "Refuse with scope explanation",
        "Recommend contacting the responsible office",
      ],
      verification: [
        "Manual QA checklist of common campus questions",
        "Spot checks against the official campus site",
      ],
      improvements: [
        "Scheduled re-ingestion of campus pages",
        "Per-source freshness scoring",
        "Office-routing for unanswerable questions",
      ],
      engineeringNote: {
        title: "How Campus Compass handles source-grounded campus answers",
        body: "Campus Compass should prioritize verified campus-specific sources over general model knowledge. When retrieval returns weak or missing context, the system clearly says it does not have enough information rather than producing an unsupported answer. This makes the assistant more trustworthy for campus workflows where accuracy matters.",
      },
    },
  },
  {
    slug: "opsledger",
    name: "OpsLedger",
    oneLiner:
      "Operational evidence system for incidents, deployments, decisions, risks, follow-up tasks, and audit trails.",
    evidence:
      "Database schema, workflow model, health checks, audit logs, incident lifecycle, postmortem generation.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Postgres", "Server actions"],
    tags: ["Backend", "Ops"],
    status: "active",
    links: [
      { label: "Case Study", href: "/projects/opsledger" },
      { label: "Architecture", href: "/projects/opsledger#architecture" },
    ],
    caseStudy: {
      problem:
        "Teams often lose operational context across Slack threads, dashboards, deployment logs, screenshots, and individual memory. OpsLedger turns incidents, decisions, evidence, risks, and follow-up tasks into structured records that can be searched, reviewed, and improved over time.",
      owned: [
        "Schema and workflow model",
        "Server actions for incident lifecycle",
        "Audit trail with before/after state",
        "Health check runner + dashboard",
        "Optional AI postmortem draft generator",
      ],
      diagram: `flowchart TD
  U["Team Member"] --> UI["Next.js Ops Dashboard"]
  UI --> SA["Server Actions / API Routes"]
  SA --> AUTH["Auth + Role Checks"]
  SA --> VAL["Validation Layer"]
  VAL --> DB["Postgres"]
  DB --> INC["Incidents"]
  DB --> DEC["Decisions"]
  DB --> EVD["Evidence"]
  DB --> TASKS["Follow-up Tasks"]
  DB --> RISKS["Risks"]
  DB --> AUDIT["Audit Trail"]
  SA --> HEALTH["Health Check Runner"]
  HEALTH --> DB
  SA --> AI["Optional Postmortem Draft Generator"]
  AI --> UI
  SA --> LOGS["App Logs"]`,
      decisions: [
        {
          title: "AI is optional — structure first",
          reason:
            "OpsLedger works because the data model is solid; AI postmortem drafts are a secondary feature, not the core product.",
        },
        {
          title: "Audit trail captures before/after state",
          reason:
            "Operational changes need rollback context, not just an action label.",
        },
        {
          title: "Health checks store metadata as jsonb",
          reason:
            "Different services have different health shapes — schema-light metadata keeps the runner extensible.",
        },
      ],
      proof: [
        "Incident lifecycle: open → investigating → resolved → closed",
        "Evidence types: log, screenshot, link, note, metric",
        "Decision with owner, reason, timestamp",
        "Risk register with likelihood + impact",
        "Service health dashboard",
      ],
      schema: [
        {
          language: "sql",
          caption: "Core incident + audit schema",
          code: `create table incidents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references ops_organizations(id) on delete cascade,
  title text not null,
  summary text,
  severity text not null check (severity in ('low', 'medium', 'high', 'critical')),
  status text not null check (status in ('open', 'investigating', 'resolved', 'closed')),
  owner_id uuid references ops_users(id),
  started_at timestamp with time zone,
  resolved_at timestamp with time zone,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table incident_evidence (
  id uuid primary key default gen_random_uuid(),
  incident_id uuid not null references incidents(id) on delete cascade,
  evidence_type text not null check (evidence_type in ('log', 'screenshot', 'link', 'note', 'metric')),
  title text not null,
  content text,
  url text,
  created_by uuid references ops_users(id),
  created_at timestamp with time zone default now()
);

create table ops_audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references ops_organizations(id) on delete cascade,
  actor_id uuid references ops_users(id),
  action text not null,
  entity_type text not null,
  entity_id uuid not null,
  before_state jsonb,
  after_state jsonb,
  created_at timestamp with time zone default now()
);`,
        },
      ],
      failureCases: [
        "Health check times out",
        "Postmortem draft generated without enough evidence",
        "Permission error on cross-org access",
        "Background job fails silently",
      ],
      fallbacks: [
        "Mark service as unknown + log timestamp",
        "Refuse to generate draft and list missing fields",
        "Auth scope enforced at server action layer",
        "Job failures captured in app logs with retry queue",
      ],
      verification: [
        "Unit tests on validation layer",
        "Integration tests on lifecycle transitions",
        "Smoke test: open → resolve → audit log entry",
      ],
      improvements: [
        "Status page export",
        "Incident timeline view",
        "Slack ingestion of evidence",
        "Per-team SLA tracking",
      ],
    },
  },
  {
    slug: "diveai",
    name: "DiveAI",
    oneLiner:
      "AI-powered trading analysis with agent integration, LLM-driven market context, and structured decision logging.",
    evidence:
      "Multi-agent workflow, structured decision schema, model fallbacks, repo-level template scaffolding.",
    stack: ["TypeScript", "Next.js", "Agent integration", "LLM"],
    tags: ["AI", "Agent", "Trading"],
    status: "active",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/sixscripts-ai/diveai-trading-analysis",
      },
      { label: "Case Study", href: "/projects/diveai" },
    ],
    caseStudy: {
      problem:
        "Discretionary trading logic is hard to encode reliably into software. DiveAI explores how an agent can reason about market context, surface structured analysis, and log decisions in a way humans can review and trust.",
      owned: [
        "Agent prompt structure",
        "Decision logging schema",
        "Model fallback strategy",
        "Repo template scaffolding for re-use",
      ],
      diagram: `flowchart TD
  U["Trader"] --> UI["Analysis UI"]
  UI --> AGENT["Analysis Agent"]
  AGENT --> CONTEXT["Market Context Builder"]
  CONTEXT --> DATA["Price + Indicator Feed"]
  AGENT --> LLM["LLM Reasoner"]
  LLM --> LOG["Decision Log"]
  LOG --> UI`,
      decisions: [
        {
          title: "Decisions logged as structured records",
          reason:
            "Trading recommendations need provenance — the model's reasoning, inputs, and timestamp must be captured.",
        },
        {
          title: "Model fallback chain",
          reason:
            "Single-model dependency is fragile; the agent should degrade gracefully when a provider fails.",
        },
      ],
      proof: [
        "Agent prompt template",
        "Decision log schema",
        "Sample analysis run",
      ],
      failureCases: [
        "LLM provider failure",
        "Indicator feed gap",
        "Ambiguous market state",
      ],
      fallbacks: [
        "Switch to backup model with logged provider",
        "Surface gap to user instead of fabricating data",
        "Refuse with explicit low-confidence label",
      ],
      verification: [
        "Manual review of stored decision logs",
        "Smoke test for agent run end-to-end",
      ],
      improvements: [
        "Backtest harness against historical data",
        "Per-strategy eval cases",
        "Explainability surface for each decision",
      ],
    },
  },
  {
    slug: "alphaxai",
    name: "AlphaXAI",
    oneLiner:
      "Inventory + forecasting intelligence platform with predictive analytics and natural-language agent chat.",
    evidence:
      "Forecasting layer, agent chat over inventory data, real-time analytics dashboard.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "AI Agents"],
    tags: ["AI", "Backend", "Agent"],
    status: "active",
    links: [
      { label: "GitHub", href: "https://github.com/sixscripts-ai/alphaxai" },
      { label: "Case Study", href: "/projects/alphaxai" },
    ],
    caseStudy: {
      problem:
        "Inventory teams need both operational visibility and forward-looking signals. AlphaXAI combines a typed inventory backend with a natural-language agent chat that can answer questions over the same data the dashboard renders.",
      owned: [
        "Inventory data model",
        "Forecasting feature layer",
        "Agent chat over inventory data",
        "Dashboard analytics views",
      ],
      diagram: `flowchart TD
  U["Operator"] --> UI["Dashboard + Chat"]
  UI --> SA["Server Actions"]
  SA --> DB["Inventory DB"]
  SA --> FORECAST["Forecast Engine"]
  SA --> AGENT["Inventory Agent"]
  AGENT --> DB
  AGENT --> UI
  FORECAST --> UI`,
      decisions: [
        {
          title: "Agent reads from the same source as the dashboard",
          reason:
            "Operators should be able to verify any agent answer against the dashboard view — no shadow data.",
        },
        {
          title: "Forecasting kept separate from agent reasoning",
          reason:
            "Forecasts are deterministic; the agent surfaces them rather than inventing new ones.",
        },
      ],
      proof: [
        "Agent-chat answer with cited records",
        "Forecast view aligned with dashboard",
      ],
      failureCases: [
        "Agent answer disagreeing with dashboard",
        "Stale forecast cache",
      ],
      fallbacks: [
        "Agent links to the underlying record so users can verify",
        "Forecast cache invalidation on stock movement",
      ],
      verification: ["Spot checks of agent answers vs. dashboard"],
      improvements: [
        "Per-SKU confidence intervals",
        "Eval cases for agent over inventory",
      ],
    },
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
