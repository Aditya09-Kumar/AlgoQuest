import { useMemo } from "react";

interface RoadmapConnectorProps {
  /** Number of milestone nodes the path must reach. */
  count: number;
  /** 0-100 — how far along the path is "reached" (drives the primary-colored fill). */
  progress: number;
}

/**
 * Builds a smooth S-curve through alternating left/right waypoints, one per
 * node, in a normalized 100-wide coordinate space (see RoadmapConnector's
 * viewBox). Height is count * 100 so each node gets an even 100-unit row —
 * the SVG stretches to the real rendered height via preserveAspectRatio="none",
 * so this never needs to measure actual DOM node positions.
 */
function buildRoadmapPath(count: number): string {
  if (count < 2) return "";

  const laneX = (i: number) => (i % 2 === 0 ? 30 : 70);
  const rowY = (i: number) => i * 100 + 50;

  let d = `M ${laneX(0)} ${rowY(0)}`;
  for (let i = 1; i < count; i++) {
    const x0 = laneX(i - 1);
    const y0 = rowY(i - 1);
    const x1 = laneX(i);
    const y1 = rowY(i);
    const midY = (y0 + y1) / 2;
    d += ` C ${x0} ${midY}, ${x1} ${midY}, ${x1} ${y1}`;
  }
  return d;
}

/** Decorative curved connector behind the roadmap's zigzag milestone cards. */
export function RoadmapConnector({ count, progress }: RoadmapConnectorProps) {
  const d = useMemo(() => buildRoadmapPath(count), [count]);

  if (count < 2) return null;

  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox={`0 0 100 ${count * 100}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Full path, muted */}
      <path
        d={d}
        fill="none"
        strokeWidth={3}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        className="stroke-border"
      />
      {/* Reached portion, drawn on top in primary color */}
      <path
        d={d}
        fill="none"
        strokeWidth={3}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100 - clampedProgress}
        className="stroke-primary transition-[stroke-dashoffset] duration-700 ease-out"
      />
    </svg>
  );
}
