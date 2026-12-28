import type { CSSProperties } from "react";
import type { Flow } from "@/data/projects";

// Four boxes, clockwise from the top left, joined by arrows.
const BOXES = [
  { x: 14, y: 34 },
  { x: 286, y: 34 },
  { x: 286, y: 196 },
  { x: 14, y: 196 },
];

const ARROWS = [
  { path: "M196 69H280", x: 238, y: 58, anchor: "middle" },
  { path: "M376 106V190", x: 388, y: 153, anchor: "start" },
  { path: "M284 231H200", x: 242, y: 220, anchor: "middle" },
  { path: "M104 194V110", x: 92, y: 157, anchor: "end" },
] as const;

interface FlowDiagramProps {
  slug: string;
  name: string;
  flow: Flow;
  className?: string;
}

export function FlowDiagram({ slug, name, flow, className }: FlowDiagramProps) {
  const tip = `flow-tip-${slug}`;
  const steps = flow.steps.map(({ title, detail }) => `${title}, ${detail}`);

  return (
    <svg
      viewBox="0 0 480 300"
      role="img"
      aria-label={`How ${name} works: ${steps.join(". Then ")}.`}
      className={`flow block ${className ?? "h-full w-full"}`}
    >
      <defs>
        <marker
          id={tip}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M1 1l5 3-5 3" className="flow-tip" />
        </marker>
      </defs>
      {flow.arrows.map((label, i) => (
        <g key={label}>
          <path
            d={ARROWS[i].path}
            markerEnd={`url(#${tip})`}
            className="flow-wire"
          />
          <text
            x={ARROWS[i].x}
            y={ARROWS[i].y}
            textAnchor={ARROWS[i].anchor}
            className="flow-note"
          >
            {label}
          </text>
        </g>
      ))}
      {flow.steps.map(({ title, detail }, i) => (
        <g
          key={title}
          transform={`translate(${BOXES[i].x} ${BOXES[i].y})`}
          className="flow-step"
          style={{ "--step": i } as CSSProperties}
        >
          <rect width="180" height="70" rx="10" />
          <text x="90" y="31" textAnchor="middle" className="flow-title">
            {title}
          </text>
          <text x="90" y="53" textAnchor="middle" className="flow-detail">
            {detail}
          </text>
        </g>
      ))}
    </svg>
  );
}
