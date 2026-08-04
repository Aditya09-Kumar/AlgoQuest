import { forwardRef } from "react";
import { CheckCircle } from "lucide-react";
import type { CurriculumModule } from "~/lib/api";
import { getModuleProgress, isLessonComplete, type ModuleStatus } from "~/lib/roadmap";
import { MODULE_STATUS_META } from "~/lib/roadmapStatus";
import { cn } from "~/lib/utils";

interface RoadmapNodeProps {
  module: CurriculumModule;
  status: ModuleStatus;
  /** 0-based position in the path — drives the badge number and which side it hugs. */
  index: number;
  /** Which side of the zigzag path this card sits on. */
  side: "left" | "right";
  isCurrent: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

const BADGE_COLOR: Record<ModuleStatus, string> = {
  completed: "bg-green-500 text-white",
  "in-progress": "bg-primary text-primary-foreground",
  upcoming: "bg-surface-2 text-muted border border-border",
};

export const RoadmapNode = forwardRef<HTMLButtonElement, RoadmapNodeProps>(
  function RoadmapNode({ module, status, index, side, isCurrent, isSelected, onSelect }, ref) {
    const { label, textClass } = MODULE_STATUS_META[status];
    const progress = getModuleProgress(module);
    const completedLessons = module.lessons.filter(isLessonComplete).length;

    return (
      <button
        ref={ref}
        type="button"
        onClick={onSelect}
        aria-current={isSelected ? "true" : undefined}
        className={cn(
          "group relative w-full text-left rounded-2xl border bg-surface-1 p-5 pt-6 transition-all duration-200",
          "hover:-translate-y-1 hover:shadow-lg hover:shadow-black/10",
          isSelected
            ? "border-primary/60 ring-1 ring-primary/40"
            : "border-border hover:border-primary/40",
          isCurrent && "ring-2 ring-primary/40 glow-primary",
        )}
      >
        {/* Status badge — overlaps the top edge, facing the connector */}
        <div
          className={cn(
            "absolute -top-4 w-10 h-10 rounded-full flex items-center justify-center border-4 border-background font-bold text-sm shadow-md shrink-0",
            side === "left" ? "right-6" : "left-6",
            BADGE_COLOR[status],
          )}
        >
          {status === "completed" ? <CheckCircle className="w-5 h-5" /> : index + 1}
        </div>

        <div className="flex items-center justify-between gap-3 mb-1.5">
          <h3 className="font-bold text-foreground text-base sm:text-lg leading-snug line-clamp-2">
            {module.title}
          </h3>
          {isCurrent && (
            <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-primary bg-primary/10 px-2 py-0.5 rounded-full">
              Current
            </span>
          )}
        </div>

        <p className={cn("text-xs font-semibold mb-3", textClass)}>{label}</p>

        {progress.totalLessons > 0 ? (
          <>
            <div className="w-full bg-surface-2 rounded-full h-1.5 mb-1.5">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${Math.min(progress.percent, 100)}%` }}
              />
            </div>
            <p className="text-xs text-muted">
              {completedLessons}/{progress.totalLessons} lessons
            </p>
          </>
        ) : (
          <p className="text-xs text-muted">No lessons yet</p>
        )}
      </button>
    );
  },
);
