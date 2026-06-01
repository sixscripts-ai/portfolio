import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

let initialized = false;

function ensureInit() {
  if (initialized) return;
  mermaid.initialize({
    startOnLoad: false,
    theme: "base",
    securityLevel: "loose",
    fontFamily: "JetBrains Mono, ui-monospace, monospace",
    themeVariables: {
      background: "#0c1014",
      primaryColor: "#121821",
      primaryTextColor: "#e6edf3",
      primaryBorderColor: "#7afcb1",
      lineColor: "#7afcb1",
      secondaryColor: "#121821",
      tertiaryColor: "#121821",
      textColor: "#e6edf3",
      mainBkg: "#121821",
      nodeBorder: "#7afcb1",
      clusterBkg: "#121821",
      clusterBorder: "#1f2733",
      edgeLabelBackground: "#0c1014",
    },
  });
  initialized = true;
}

export default function Mermaid({ chart, id }: { chart: string; id?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    ensureInit();
    let cancelled = false;
    const renderId = `m-${id ?? Math.random().toString(36).slice(2)}`;
    mermaid
      .render(renderId, chart)
      .then(({ svg }) => {
        if (!cancelled) setSvg(svg);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Diagram render failed");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  if (error) {
    return (
      <div className="border border-danger/40 bg-danger/5 p-4 font-mono text-xs text-danger">
        Mermaid render error: {error}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="mermaid-host overflow-x-auto border border-hairline bg-surface p-6"
      role="img"
      aria-label="Architecture diagram"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
