import { forwardRef } from "react";
import type { CurriculumModule } from "~/lib/api";
import { isLessonComplete, type ModuleStatus } from "~/lib/roadmap";
import { MODULE_STATUS_META } from "~/lib/roadmapStatus";

interface RoadmapNodeProps {
  module: CurriculumModule;
  status: ModuleStatus;
  isCurrent: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

export const RoadmapNode = forwardRef<HTMLButtonElement, RoadmapNodeProps>(
  function RoadmapNode({ module, status, isCurrent, isSelected, onSelect }, ref) {
    const { label, icon: StatusIcon, dotBorder, iconClass, textClass } = MODULE_STATUS_META[status];
    const totalLessons = module.lessons.length;
    const completedLessons = module.lessons.filter(isLessonComplete).length;

    return (
      <button
        ref={ref}
        type="button"
        onClick={onSelect}
        aria-current={isSelected ? "true" : undefined}
        className="relative block w-full text-left pl-12 md:pl-20"
      >
        {/* Marker dot — position matches the connector line in RoadmapTimeline */}
        <div
          className={`absolute left-2 md:left-6 w-5 h-5 rounded-full bg-surface-1 border-2 flex items-center justify-center ${dotBorder}`}
        >
          <StatusIcon className={`w-3 h-3 ${iconClass}`} />
        </div>

        {/* Content */}
        <div
          className={`rounded-xl border px-4 py-3 bg-surface-1 transition-colors ${
            isSelected
              ? "border-primary/50 ring-1 ring-primary/30"
              : "border-border hover:border-primary/30"
          }`}
        >
          <div className="flex items-center justify-between gap-3 mb-1">
            <h3 className="font-semibold text-foreground text-sm sm:text-base truncate">
              {module.title}
            </h3>
            {isCurrent && (
              <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                Current
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-medium ${textClass}`}>{label}</span>
            <span className="text-xs text-muted">
              {totalLessons === 0
                ? "No lessons yet"
                : `${completedLessons}/${totalLessons} lessons`}
            </span>
          </div>
        </div>
      </button>
    );
  },
);
