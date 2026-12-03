/**
 * Fig. 1, the signature element: the real retrieval pipeline of the featured project,
 * with one pulse travelling down the rail and each stage marking as it passes.
 * Pure CSS animation (transform/opacity/colour), off under prefers-reduced-motion.
 */
const STAGES = [
  { name: "Question", detail: "“How much does the Business plan cost?”" },
  { name: "Embed", detail: "text-embedding-3-small, cached in Redis" },
  { name: "Retrieve", detail: "pgvector + full-text search, fused with RRF" },
  { name: "Filter", detail: "access rules applied inside the SQL query" },
  { name: "Generate", detail: "gpt-4.1-mini, JSON-schema output" },
  { name: "Verify", detail: "every citation checked against its passage" },
  { name: "Answer", detail: "“199 USD per user per month [1]”" },
];

const CYCLE = 7; // seconds for one pass

export function PipelineFigure() {
  return (
    <figure className="relative">
      {/* The one gradient: a faint wash behind the figure. */}
      <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,rgb(139_92_246/0.10),transparent)]" />
      <div className="rounded-lg border border-line bg-bg-2 p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between font-mono text-[13px] text-fg-3">
          <span>rag.pipeline</span>
          <span>7 stages</span>
        </div>
        <ol className="relative" aria-label="Retrieval pipeline stages">
          {/* rail */}
          <span aria-hidden className="absolute bottom-3 left-[7px] top-3 w-px bg-line-strong" />
          {/* pulse: the wrapper is as tall as the rail, so translateY(100%) = one full pass */}
          <span aria-hidden className="absolute bottom-3 left-[4px] top-3 w-[7px] animate-[pulse-run_var(--cycle)_linear_infinite]" style={{ ["--cycle" as string]: `${CYCLE}s` }}>
            <span className="block size-[7px] rounded-full bg-accent" />
          </span>
          {STAGES.map((s, i) => (
            <li key={s.name} className="relative grid grid-cols-[15px_1fr] gap-4 py-2.5">
              <span
                aria-hidden
                className="mt-[7px] size-[15px] rounded-full border border-line-strong bg-bg-2 animate-[stage-mark_var(--cycle)_linear_infinite]"
                style={{ ["--cycle" as string]: `${CYCLE}s`, animationDelay: `${(i / (STAGES.length - 1)) * CYCLE * 0.86 - 0.1}s` }}
              />
              <div>
                <div className="text-[15px] font-medium">
                  <span className="mr-3 font-mono text-[13px] text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                  {s.name}
                </div>
                <div className="text-[14px] text-fg-2">{s.detail}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-4 font-display text-[18px] italic text-fg-2">
        Fig. 1. The retrieval pipeline behind the Enterprise AI Knowledge Assistant.
      </figcaption>
      <style>{`
        @keyframes pulse-run { 0% { transform: translateY(0); opacity: 0 } 4% { opacity: 1 } 86% { transform: translateY(100%); opacity: 1 } 92%, 100% { transform: translateY(100%); opacity: 0 } }
        @keyframes stage-mark { 0% { border-color: var(--color-accent); background: color-mix(in srgb, var(--color-accent) 25%, var(--color-bg-2)) } 12%, 100% { border-color: var(--color-line-strong); background: var(--color-bg-2) } }
      `}</style>
    </figure>
  );
}
