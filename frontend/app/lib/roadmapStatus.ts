/**
 * Display metadata for DisplayStatus — label, icon, and color classes.
 * Lives in lib (not components/roadmap) so any component that needs to
 * show a module's status — timeline node, connector, details panel, or
 * future additions — reads the same definitions instead of redefining them.
 */
import { CheckCircle, PlayCircle, CircleDot, Circle, type LucideIcon } from "lucide-react";
import type { ModuleStatus } from "~/lib/roadmap";

/**
 * The four *visual* states, distinct from ModuleStatus (raw lesson-completion
 * counts, see lib/roadmap.ts). ModuleStatus never learns about currentModuleId —
 * this presentation-layer type is what combines the two. See getDisplayStatus.
 */
export type DisplayStatus = "completed" | "current" | "in-progress" | "not-started";

/**
 * Combines raw completion status with "is this the learner's current module"
 * into the four visual states. Completed always wins; among the rest, the
 * current module always reads as CURRENT even with partial or zero progress;
 * everything else falls back to its own raw completion (in-progress vs.
 * not-started, née "upcoming").
 */
export function getDisplayStatus(status: ModuleStatus, isCurrent: boolean): DisplayStatus {
  if (status === "completed") return "completed";
  if (isCurrent) return "current";
  if (status === "in-progress") return "in-progress";
  return "not-started";
}

export interface ModuleStatusMeta {
  label: string;
  icon: LucideIcon;
  /** Text color used by the compact details panel and node caption. */
  textClass: string;
  /** Circular node background. */
  nodeBg: string;
  /** Node number/icon color. */
  nodeIconClass: string;
  /** Extra ring/shadow classes for the current node's glow — empty for the others. */
  nodeGlow: string;
  /** Connector segment stroke color, leaving from this status's node. */
  connectorStroke: string;
  /** Upcoming segments render dashed; completed/current render solid. */
  connectorDashed: boolean;
}

export const MODULE_STATUS_META: Record<DisplayStatus, ModuleStatusMeta> = {
  completed: {
    label: "Completed",
    icon: CheckCircle,
    textClass: "text-emerald-500",
    nodeBg: "bg-emerald-500",
    nodeIconClass: "text-white",
    nodeGlow: "",
    connectorStroke: "stroke-emerald-500",
    connectorDashed: false,
  },
  current: {
    label: "Current",
    icon: PlayCircle,
    textClass: "text-red-500",
    // red-600 (#dc2626, already used elsewhere in this app as
    // --color-primary-hover) instead of red-500 — a deeper, less neon fill
    // that still reads unmistakably as "red" and keeps strong white-on-red
    // contrast for the number, without feeling like a bright error state.
    nodeBg: "bg-red-600",
    nodeIconClass: "text-white",
    // Two solid rings (5px + 10px past the 120px circle's edge) put the
    // total hard footprint at ~140px, in the ~135-145px target range; the
    // 24px blur is a soft glow on top, not counted toward that footprint.
    // Alphas tuned down from the original pass for a more refined glow that
    // still reads as the strongest active state on the roadmap.
    nodeGlow:
      "shadow-[0_0_0_5px_rgba(220,38,38,0.16),0_0_0_10px_rgba(220,38,38,0.10),0_0_24px_rgba(220,38,38,0.35)]",
    connectorStroke: "stroke-red-600",
    connectorDashed: false,
  },
  // Started but not the learner's current module — an opaque, restrained
  // ring using the app's existing --color-accent token. Opaque (not a
  // translucent tint) so the connector segment behind it is fully hidden,
  // not blended through; still visually distinct from CURRENT/COMPLETED's
  // solid fills and carries no glow, so it never competes with CURRENT.
  "in-progress": {
    label: "In Progress",
    icon: CircleDot,
    textClass: "text-accent",
    nodeBg: "bg-surface-2 border-2 border-accent",
    nodeIconClass: "text-accent",
    nodeGlow: "",
    connectorStroke: "stroke-accent",
    connectorDashed: false,
  },
  "not-started": {
    label: "Not Started",
    icon: Circle,
    textClass: "text-muted",
    nodeBg: "bg-surface-2 border border-border",
    nodeIconClass: "text-muted",
    nodeGlow: "",
    connectorStroke: "stroke-border",
    connectorDashed: true,
  },
};
