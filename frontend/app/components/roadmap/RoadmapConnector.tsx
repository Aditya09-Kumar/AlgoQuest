import { useMemo } from "react";
import { MODULE_STATUS_META, type DisplayStatus } from "~/lib/roadmapStatus";

interface RoadmapConnectorProps {
  /** One status per node, in path order — segment i's color/dash comes
   *  from statuses[i], the node the segment leaves from. */
  statuses: DisplayStatus[];
  /** Horizontal bow per segment, in this connector's own normalized 0-100
   *  coordinate space. 0 draws a straight spine (mobile); >0 draws the
   *  alternating S-curve (desktop). */
  amplitude: number;
  /** Where the node column's true center sits, in the same normalized
   *  0-100 space — the caller's wrapping element determines what real
   *  pixel position this maps to. Defaults to 50 (mid-box) for a
   *  connector meant to span a box already centered on the node. */
  centerX?: number;
}

const ROW = 100;

/**
 * One cubic-bezier segment per pair of adjacent nodes, all anchored at
 * `centerX` — matching the fixed single-axis node column — and bowing to
 * alternating sides between nodes for the S-curve look. Normalized
 * 100-wide coordinate space, stretched via preserveAspectRatio="none" to
 * the real rendered height, so this never measures actual DOM positions.
 */
function buildSegments(count: number, amplitude: number, centerX: number): string[] {
  const segments: string[] = [];
  for (let i = 0; i < count - 1; i++) {
    const y0 = i * ROW + ROW / 2;
    const y1 = (i + 1) * ROW + ROW / 2;
    const midY = (y0 + y1) / 2;
    const bow = i % 2 === 0 ? amplitude : -amplitude;
    segments.push(
      `M ${centerX} ${y0} C ${centerX + bow} ${midY}, ${centerX + bow} ${midY}, ${centerX} ${y1}`,
    );
  }
  return segments;
}

/** Decorative connector behind the roadmap's single-axis milestone nodes. */
export function RoadmapConnector({ statuses, amplitude, centerX = 50 }: RoadmapConnectorProps) {
  const count = statuses.length;
  const segments = useMemo(
    () => buildSegments(count, amplitude, centerX),
    [count, amplitude, centerX],
  );

  if (count < 2) return null;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox={`0 0 100 ${count * ROW}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {segments.map((d, i) => {
        const meta = MODULE_STATUS_META[statuses[i]];
        return (
          <path
            key={i}
            d={d}
            fill="none"
            strokeWidth={3.5}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            strokeDasharray={meta.connectorDashed ? "7 7" : undefined}
            className={`${meta.connectorStroke} transition-colors duration-500`}
          />
        );
      })}
    </svg>
  );
}
