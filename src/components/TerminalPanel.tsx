import { useEffect, useState } from "react";

const lines = [
  "$ npx create-ai-agent --stack nextjs,postgres,vector",
  "> Initializing retrieval pipeline ......... ok",
  "> Wiring agent loop (plan → tool → observe) . ok",
  "> Mounting eval harness  ................. ok",
  "> Surfacing failure states  .............. ok",
  "> Deploy → vercel.app  ................... ok",
];

export default function TerminalPanel() {
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (step >= lines.length) return;
    const target = lines[step];
    if (chars < target.length) {
      const t = setTimeout(() => setChars((c) => c + 1), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setStep((s) => s + 1);
      setChars(0);
    }, 280);
    return () => clearTimeout(t);
  }, [step, chars]);

  const visible = lines.slice(0, step);
  const current = step < lines.length ? lines[step].slice(0, chars) : "";

  return (
    <div className="border border-hairline bg-surface w-full">
      <div className="flex items-center justify-between border-b border-hairline px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="block w-2.5 h-2.5 rounded-full bg-danger/80" />
          <span className="block w-2.5 h-2.5 rounded-full bg-amber/80" />
          <span className="block w-2.5 h-2.5 rounded-full bg-phosphor/80" />
        </div>
        <span className="font-mono text-[10px] tracking-widest uppercase text-muted">
          ~/sixscripts-ai · zsh
        </span>
        <span className="w-12" />
      </div>
      <pre className="font-mono text-[12.5px] leading-relaxed p-4 text-body min-h-[220px] whitespace-pre-wrap break-words">
        {visible.map((l, i) => (
          <div key={i} className={l.startsWith("$") ? "text-phosphor" : "text-body"}>
            {l}
          </div>
        ))}
        {step < lines.length && (
          <div className={current.startsWith("$") ? "text-phosphor" : "text-body"}>
            {current}
            <span className="inline-block w-2 h-3 bg-phosphor align-middle ml-0.5 animate-caret" />
          </div>
        )}
      </pre>
    </div>
  );
}
