/** Data-driven architecture diagram: boxes on a fixed canvas, elbow connectors, numbered flows. */

export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  title: string;
  subtitle?: string;
  emphasis?: boolean;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  /** Connect bottom/top instead of right/left (for boxes stacked in one column). */
  vertical?: boolean;
}

export interface Diagram {
  width: number;
  height: number;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const W = 180;
const H = 64;

function edgePath(a: DiagramNode, b: DiagramNode, vertical?: boolean) {
  if (vertical) {
    const x = a.x + W / 2;
    const [y1, y2] = a.y < b.y ? [a.y + H, b.y] : [a.y, b.y + H];
    return { d: `M ${x} ${y1} V ${y2}`, mid: { x, y: (y1 + y2) / 2 } };
  }
  const x1 = a.x + W;
  const y1 = a.y + H / 2;
  const x2 = b.x;
  const y2 = b.y + H / 2;
  const mx = Math.round((x1 + x2) / 2);
  return { d: `M ${x1} ${y1} H ${mx} V ${y2} H ${x2}`, mid: { x: (mx + x2) / 2, y: y2 } };
}

export function ArchitectureDiagram({
  diagram,
  title,
  compact = false,
}: {
  diagram: Diagram;
  title: string;
  compact?: boolean;
}) {
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const arrowId = `arrow-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}${compact ? "-c" : ""}`;
  return (
    <svg
      viewBox={`-4 -4 ${diagram.width + 8} ${diagram.height + 8}`}
      role="img"
      aria-label={title}
      className="h-auto w-full"
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L8 4 L0 8 z" fill="var(--color-fg-3)" />
        </marker>
      </defs>
      {diagram.edges.map((e, i) => {
        const a = byId.get(e.from);
        const b = byId.get(e.to);
        if (!a || !b) return null;
        const { d, mid } = edgePath(a, b, e.vertical);
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="var(--color-line-strong)" strokeWidth={1.25} markerEnd={`url(#${arrowId})`} />
            {e.label && !compact && (
              <g>
                <circle cx={mid.x} cy={mid.y} r={10} fill="var(--color-bg-2)" stroke="var(--color-line-strong)" />
                <text x={mid.x} y={mid.y + 4} textAnchor="middle" fontSize={11} fontFamily="var(--font-mono)" fill="var(--color-fg-2)">
                  {e.label}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {diagram.nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x}
            y={n.y}
            width={W}
            height={H}
            rx={6}
            fill={n.emphasis ? "var(--color-card)" : "var(--color-bg-2)"}
            stroke={n.emphasis ? "var(--color-accent)" : "var(--color-line-strong)"}
            strokeWidth={1}
          />
          <text x={n.x + 14} y={n.y + (compact ? 38 : 28)} fontSize={compact ? 15 : 14} fontWeight={500} fill="var(--color-fg)" fontFamily="var(--font-sans)">
            {n.title}
          </text>
          {n.subtitle && !compact && (
            <text x={n.x + 14} y={n.y + 47} fontSize={12} fill="var(--color-fg-2)" fontFamily="var(--font-mono)">
              {n.subtitle}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
