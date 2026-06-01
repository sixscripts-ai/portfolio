import { profile } from "@/data/profile";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-hairline mt-24 no-print">
      <div className="container py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="label">Endpoint</p>
          <p className="font-display text-2xl mt-1">{profile.name}</p>
          <p className="text-muted text-sm mt-1 max-w-md">
            Built with Vite, React, Tailwind, and Mermaid. Source-grounded,
            failure-aware, and deployed on Vercel.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="label">Reach</p>
          <div className="flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn"
              aria-label="GitHub"
            >
              <Github size={14} /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn"
              aria-label="LinkedIn"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="btn" aria-label="Email">
              <Mail size={14} /> Email
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-hairline">
        <div className="container py-4 flex items-center justify-between font-mono text-[10px] tracking-widest uppercase text-muted">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>build = evidence</span>
        </div>
      </div>
    </footer>
  );
}
