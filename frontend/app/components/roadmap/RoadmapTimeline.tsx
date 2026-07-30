import { useEffect, useRef } from "react";
import type { CurriculumModule } from "~/lib/api";
import { getModuleStatus } from "~/lib/roadmap";
import { RoadmapNode } from "./RoadmapNode";

interface RoadmapTimelineProps {
  /** Already sorted by module order — see getSortedModules in ~/lib/roadmap. */
  modules: CurriculumModule[];
  currentModuleId: number | null;
  selectedModuleId: number | null;
  onSelectModule: (moduleId: number) => void;
}

export function RoadmapTimeline({
  modules,
  currentModuleId,
  selectedModuleId,
  onSelectModule,
}: RoadmapTimelineProps) {
  const currentNodeRef = useRef<HTMLButtonElement>(null);
  const hasAutoScrolledRef = useRef(false);

  // Scrolls the current module into view exactly once, on the roadmap's
  // first render — never again afterward, even if this effect re-runs.
  useEffect(() => {
    if (hasAutoScrolledRef.current || !currentNodeRef.current) return;
    currentNodeRef.current.scrollIntoView({ block: "nearest", behavior: "smooth" });
    hasAutoScrolledRef.current = true;
  }, [currentModuleId]);

  return (
    <div className="relative max-h-[70vh] overflow-y-auto pr-1">
      {/* Single continuous connector — its height tracks the node stack's
          flow height automatically, so it stretches for any module count. */}
      <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-border" />

      <div className="space-y-4 py-1">
        {modules.map((module) => {
          const isCurrent = module.id === currentModuleId;
          const isSelected = module.id === selectedModuleId;
          return (
            <RoadmapNode
              key={module.id}
              ref={isCurrent ? currentNodeRef : undefined}
              module={module}
              status={getModuleStatus(module)}
              isCurrent={isCurrent}
              isSelected={isSelected}
              onSelect={() => onSelectModule(module.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
