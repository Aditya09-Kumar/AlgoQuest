/**
 * Display metadata for ModuleStatus — label, icon, and color classes.
 * Lives in lib (not components/roadmap) so any component that needs to
 * show a module's status — timeline node, details panel, or future
 * additions — reads the same label/color instead of redefining them.
 */
import { CheckCircle, PlayCircle, Circle, type LucideIcon } from "lucide-react";
import type { ModuleStatus } from "~/lib/roadmap";

export interface ModuleStatusMeta {
  label: string;
  icon: LucideIcon;
  dotBorder: string;
  iconClass: string;
  textClass: string;
}

export const MODULE_STATUS_META: Record<ModuleStatus, ModuleStatusMeta> = {
  completed: {
    label: "Completed",
    icon: CheckCircle,
    dotBorder: "border-green-500",
    iconClass: "text-green-500",
    textClass: "text-green-500",
  },
  "in-progress": {
    label: "In Progress",
    icon: PlayCircle,
    dotBorder: "border-blue-500",
    iconClass: "text-blue-500",
    textClass: "text-blue-500",
  },
  upcoming: {
    label: "Upcoming",
    icon: Circle,
    dotBorder: "border-border",
    iconClass: "text-muted",
    textClass: "text-muted",
  },
};
