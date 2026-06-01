# Ashton Aschenbrener — Portfolio & Resume PRD

## 1. Product Overview

A professional, evidence-driven web portfolio for Ashton Aschenbrener that proves credibility as a full-stack AI engineer through architecture diagrams, schemas, evals, and failure-handling notes — not generic AI demo cards. Targets early-stage AI/product engineering hiring teams.

## 2. Core Features

### 2.1 User Roles
Not applicable — public portfolio, single visitor type.

### 2.2 Feature Module

1. **Home**: hero with positioning statement, terminal-style command animation, capabilities grid, featured projects rail, hiring-target CTA.
2. **About**: extended narrative, education, current focus, what I build / how I work columns.
3. **Experience**: chronological work history with achievements (impact-first copy).
4. **Projects index**: filterable cards for GhostSSH, ICT Knowledge Engine, Aqentix, Campus Compass, OpsLedger, DiveAI, AlphaXAI — each with `Live`, `GitHub`, `Case Study`, `Architecture` action buttons and an Evidence line.
5. **Case Study (per project)**: Problem → What I Owned → Architecture (Mermaid diagram) → Core Decisions → Implementation Proof → Failure Handling → Verification → What I'd Improve. Includes inline schema/eval blocks for relevant projects.
6. **Skills**: grouped technical/soft skills with proficiency tags.
7. **Resume**: embedded readable view + downloadable PDF.
8. **Contact**: email, GitHub, LinkedIn, plus a functional contact form (mailto fallback).

### 2.3 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Home | Hero | Headline, subheadline, terminal-typing animation cycling through stack pipeline lines, primary CTA to Projects + secondary to Resume |
| Home | What I Build | 5-card capability grid (Autonomous Agents, RAG & Retrieval, AI Knowledge Systems, Trading Intelligence, Full-Stack Deployment) |
| Home | Featured Projects | 3 highlight cards with Live/GitHub/Case Study links and Evidence line |
| Home | Hiring CTA | Conversion block linking to Contact |
| About | Bio | Long-form positioning, education at MiraCosta College AI program |
| About | Working principles | Cards: architecture-first, source-grounding, failure-aware, evidence over hype |
| Experience | Timeline | Vertical timeline cards with role, dates, achievements |
| Projects | Filter bar | Filter by tag (AI, RAG, Backend, Trading, Ops) |
| Projects | Project card | Title, one-liner, stack, action buttons, Evidence line |
| Case Study | Header | Title, role, links, status badges |
| Case Study | Diagram | Mermaid architecture rendered to SVG |
| Case Study | Schema/Evals | Syntax-highlighted SQL/JSON/TS code with copy button |
| Case Study | Failure Handling | Bulleted handled cases + fallback behavior |
| Skills | Groups | Grid of proficiency-tagged skill chips |
| Resume | Embed | Print-ready resume layout + Download PDF button |
| Contact | Form | Name, email, message; mailto submit fallback; direct contact links |

## 3. Core Process

Visitor lands on Home → reads positioning → scrolls capabilities → clicks a Featured Project → opens Case Study → inspects architecture diagram, schema, failure handling → returns to Projects index or jumps to Resume / Contact.

```mermaid
flowchart TD
  "Home" --> "Projects Index"
  "Home" --> "About"
  "Home" --> "Resume"
  "Projects Index" --> "Case Study Page"
  "Case Study Page" --> "Live Demo (external)"
  "Case Study Page" --> "GitHub Repo (external)"
  "Home" --> "Contact"
  "Resume" --> "Download PDF"
```

## 4. User Interface Design

### 4.1 Design Style

- **Aesthetic direction**: Editorial-technical — dark obsidian canvas with phosphor-green terminal accents and warm signal-amber highlights. Treats the portfolio as a build log, not a marketing site.
- **Primary palette**: `#07090c` ink, `#0c1014` surface, `#121821` raised surface, `#e6edf3` body, `#7afcb1` phosphor accent, `#f5b14a` signal amber, `#ff5d6c` danger red.
- **Typography**: `Fraunces` (display, optical 144) for headlines, `JetBrains Mono` for code/labels/timestamps, `Inter Tight` for body. Generous tracking on small caps section labels.
- **Layout**: 12-column grid, asymmetric hero, sticky side rail navigation on case study pages, generous gutters.
- **Buttons**: square-edged with 1px hairline borders, hover reveals corner ticks (terminal cursor aesthetic). Primary uses phosphor accent.
- **Icons**: Lucide line icons at 1.25px stroke; never decorative, always semantic.
- **Motion**: subtle entrance reveals (8px y-translate + opacity), terminal type-on for hero command, no page transitions.

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Hero | Display Fraunces 5xl–8xl, monospace caret, asymmetric two-column with terminal panel right |
| Home | Capability cards | 1px hairline borders, hover phosphor glow, mono labels |
| Projects | Card grid | 2-col desktop, image-less but typographic; status dot + Evidence line |
| Case Study | Diagram | Rendered Mermaid in dark theme with phosphor edges |
| Case Study | Code block | rounded-none, ink background, line numbers, copy chip |
| Resume | Document layout | Magazine-style spread: side meta column + main content |
| Contact | Form | Floating-label inputs, hairline focus ring |

### 4.3 Responsiveness

Desktop-first (1440px reference). Adapts to tablet (≥768px collapses asymmetric grid to single column with retained terminal panel below hero) and mobile (≥360px stacks all cards, sticky bottom nav rail removed, top hamburger). Touch targets ≥44px. Diagrams horizontally scroll on small screens.

