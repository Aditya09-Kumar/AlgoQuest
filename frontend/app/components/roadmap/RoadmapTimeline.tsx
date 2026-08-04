import { useEffect, useRef } from "react";
import type { CurriculumModule } from "~/lib/api";
import { getModuleStatus } from "~/lib/roadmap";
import { RoadmapNode } from "./RoadmapNode";
import { RoadmapConnector } from "./RoadmapConnector";
import { cn } from "~/lib/utils";

interface RoadmapTimelineProps {
  /** Already sorted by module order — see getSortedModules in ~/lib/roadmap. */
  modules: CurriculumModule[];
  currentModuleId: number | null;
  selectedModuleId: number | null;
  onSelectModule: (moduleId: number) => void;
}

/**
 * Zigzag "quest path" layout — alternates each module card left/right and
 * draws a curved connector behind them. The connector is purely index-driven
 * (see RoadmapConnector), so this never needs to measure real DOM positions
 * and stays correct for any module count or card height.
 */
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
    currentNodeRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
    hasAutoScrolledRef.current = true;
  }, [currentModuleId]);

  const currentIndex = modules.findIndex((m) => m.id === currentModuleId);
  const progress =
    modules.length <= 1 || currentIndex === -1
      ? 100
      : ((currentIndex + 0.5) / modules.length) * 100;

  return (
    <div className="relative py-4">
      <div className="hidden sm:block">
        <RoadmapConnector count={modules.length} progress={progress} />
      </div>

      <div className="relative flex flex-col gap-10 sm:gap-14">
        {modules.map((module, index) => {
          const isCurrent = module.id === currentModuleId;
          const isSelected = module.id === selectedModuleId;
          const side: "left" | "right" = index % 2 === 0 ? "left" : "right";
          return (
            <div
              key={module.id}
              className={cn("w-full flex", side === "left" ? "sm:justify-start" : "sm:justify-end")}
            >
              <div className="w-full sm:w-[85%] md:w-[70%]">
                <RoadmapNode
                  ref={isCurrent ? currentNodeRef : undefined}
                  module={module}
                  status={getModuleStatus(module)}
                  index={index}
                  side={side}
                  isCurrent={isCurrent}
                  isSelected={isSelected}
                  onSelect={() => onSelectModule(module.id)}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
