import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CodeBlock({
  code,
  language,
  caption,
}: {
  code: string;
  language: string;
  caption?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <figure className="border border-hairline bg-surface">
      <figcaption className="flex items-center justify-between px-4 py-2 border-b border-hairline">
        <span className="font-mono text-[10px] tracking-widest uppercase text-muted">
          {language}{caption ? ` · ${caption}` : ""}
        </span>
        <button
          onClick={onCopy}
          className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest uppercase text-muted hover:text-phosphor"
          aria-label="Copy code"
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 text-[12.5px] leading-relaxed font-mono text-body">
        <code>{code}</code>
      </pre>
    </figure>
  );
}
