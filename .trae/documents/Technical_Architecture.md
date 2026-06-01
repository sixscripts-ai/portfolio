# Technical Architecture — Ashton Aschenbrener Portfolio

## 1. Architecture Design

```mermaid
flowchart TD
  "Visitor Browser" --> "Vite SPA (React 18 + TS)"
  "Vite SPA (React 18 + TS)" --> "React Router v6"
  "React Router v6" --> "Page Components"
  "Page Components" --> "Static Content Modules (TS data)"
  "Page Components" --> "Mermaid Renderer"
  "Page Components" --> "Resume PDF (public assets)"
  "Page Components" --> "External Links (GitHub / Vercel deploys / LinkedIn)"
  "Vite SPA (React 18 + TS)" --> "Tailwind CSS v3 Theme"
```

## 2. Technology Description

- Frontend: React@18 + TypeScript + Vite + tailwindcss@3
- Initialization Tool: vite-init
- Routing: react-router-dom@6
- Diagrams: mermaid@10 rendered client-side via `mermaid.render`
- Icons: lucide-react
- Animation: framer-motion (lightweight, used sparingly for entrance reveals)
- Backend: None (fully static, deploy-ready to Vercel)
- Database: None — all content lives in typed TS data modules at `src/data/*.ts`
- Forms: Contact form uses `mailto:` fallback (no backend dependency)

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, capabilities, featured projects, hiring CTA |
| `/about` | Extended bio, working principles, education |
| `/experience` | Professional timeline |
| `/projects` | Filterable index of all projects |
| `/projects/:slug` | Per-project case study with architecture, schema, evals, failure handling |
| `/skills` | Grouped technical and soft skills |
| `/resume` | Embedded resume + download |
| `/contact` | Contact form + direct links |
| `*` | 404 page returning to Home |

## 4. API Definitions

No backend. Static client app. All data lives in typed modules:

```ts
// src/data/projects.ts
export type ProjectLink = { label: 'Live' | 'GitHub' | 'Case Study' | 'Architecture'; href: string };
export type Project = {
  slug: string;
  name: string;
  oneLiner: string;
  evidence: string;
  stack: string[];
  tags: ('AI' | 'RAG' | 'Backend' | 'Trading' | 'Ops' | 'Agent')[];
  links: ProjectLink[];
  caseStudy?: CaseStudy;
};
export type CaseStudy = {
  problem: string;
  owned: string[];
  diagram: string; // mermaid source
  decisions: { title: string; reason: string }[];
  proof: string[];
  schema?: { language: 'sql' | 'ts' | 'json'; code: string; caption?: string }[];
  failureCases: string[];
  fallbacks: string[];
  verification: string[];
  improvements: string[];
};
```

## 5. Server Architecture Diagram

Not applicable — fully static SPA.

## 6. Data Model

Not applicable — content modules only. Project, Experience, Skill records are defined as TypeScript types in `src/data/`.

## 7. Project Structure

```
portfolio/
  index.html
  vite.config.ts
  tailwind.config.ts
  postcss.config.js
  tsconfig.json
  public/
    resume.pdf
    favicon.svg
    sitemap.xml
    robots.txt
  src/
    main.tsx
    App.tsx
    routes.tsx
    styles/
      globals.css
    components/
      Layout.tsx
      Nav.tsx
      Footer.tsx
      Mermaid.tsx
      CodeBlock.tsx
      ProjectCard.tsx
      CaseStudyLayout.tsx
      Section.tsx
      TerminalPanel.tsx
    data/
      projects.ts
      experience.ts
      skills.ts
      profile.ts
    pages/
      Home.tsx
      About.tsx
      Experience.tsx
      Projects.tsx
      ProjectDetail.tsx
      Skills.tsx
      Resume.tsx
      Contact.tsx
      NotFound.tsx
```

## 8. Performance & SEO

- Vite production build with code splitting on route boundaries (React.lazy + Suspense for `ProjectDetail`).
- Mermaid loaded lazily only when a Case Study is opened.
- All static content prerenderable via Vercel; SPA fallback configured via `vercel.json` rewrites.
- `<meta>` tags + Open Graph + Twitter card per route via a `SEO` component.
- `sitemap.xml` and `robots.txt` in `public/`.
- Semantic HTML5 (`main`, `nav`, `section`, `article`, `time`, `address`).
- WCAG 2.1 AA: color-contrast ≥ 4.5:1 for body text, focus-visible rings, skip-to-content link, alt text where needed, aria-labels on icon-only buttons.

## 9. Deployment

- Hosting: Vercel (zero-config Vite preset).
- `vercel.json` rewrites all unknown routes to `/index.html`.
- Output: `dist/` static bundle.
