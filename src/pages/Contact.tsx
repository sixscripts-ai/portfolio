import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import Section from "@/components/Section";
import { profile } from "@/data/profile";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name || "visitor"}`);
    const body = encodeURIComponent(
      `From: ${name} <${email}>\n\n${message}\n\n— sent via aaschenbrener-portfolio`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <Section
      label="06 / Contact"
      title={<>Open to early-stage AI / product engineering roles.</>}
    >
      <div className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-6">
          <p className="text-body/85 leading-relaxed max-w-md">
            The fastest path is email. If you're a recruiter or founder, the form
            on the right will draft a message in your default mail client — no
            tracking, no backend.
          </p>
          <div className="space-y-3">
            <a href={`mailto:${profile.email}`} className="btn w-full justify-between">
              <span className="flex items-center gap-2"><Mail size={14} /> {profile.email}</span>
              <span className="text-muted">→</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn w-full justify-between"
            >
              <span className="flex items-center gap-2"><Github size={14} /> sixscripts-ai</span>
              <span className="text-muted">→</span>
            </a>
            <a
              href={profile.githubAlt}
              target="_blank"
              rel="noreferrer"
              className="btn w-full justify-between"
            >
              <span className="flex items-center gap-2"><Github size={14} /> sixscriptssoftware</span>
              <span className="text-muted">→</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn w-full justify-between"
            >
              <span className="flex items-center gap-2"><Linkedin size={14} /> aaschenbrener</span>
              <span className="text-muted">→</span>
            </a>
          </div>
        </div>
        <form
          onSubmit={onSubmit}
          className="md:col-span-7 border border-hairline bg-surface p-6 md:p-8 space-y-5"
        >
          <Field id="name" label="Your name">
            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-b border-hairline focus:border-phosphor outline-none py-2 text-body"
              placeholder="Jane Founder"
            />
          </Field>
          <Field id="email" label="Email">
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-hairline focus:border-phosphor outline-none py-2 text-body"
              placeholder="jane@yourcompany.com"
            />
          </Field>
          <Field id="message" label="Message">
            <textarea
              id="message"
              required
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-transparent border-b border-hairline focus:border-phosphor outline-none py-2 text-body resize-y"
              placeholder="What are you building, and what role are you trying to fill?"
            />
          </Field>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs font-mono text-muted">
              Submits via your mail client · no data is stored.
            </p>
            <button type="submit" className="btn btn-primary">
              <Send size={14} /> Draft email
            </button>
          </div>
        </form>
      </div>
    </Section>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="font-mono text-[10px] tracking-widest uppercase text-muted"
      >
        {label}
      </label>
      <div className="mt-1">{children}</div>
    </div>
  );
}
