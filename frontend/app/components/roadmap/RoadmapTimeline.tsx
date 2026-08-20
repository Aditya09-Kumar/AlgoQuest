import { useEffect, useMemo, useRef } from "react";
import type { CurriculumModule } from "~/lib/api";
import { getModuleStatus } from "~/lib/roadmap";
import { getDisplayStatus, type DisplayStatus } from "~/lib/roadmapStatus";
import { RoadmapNode } from "./RoadmapNode";
import { RoadmapConnector } from "./RoadmapConnector";

interface RoadmapTimelineProps {
  /** Already sorted by module order — see getSortedModules in ~/lib/roadmap. */
  modules: CurriculumModule[];
  currentModuleId: number | null;
  selectedModuleId: number | null;
  onSelectModule: (moduleId: number) => void;
}

/**
 * Straight single-axis "quest path": every node's circle center sits on
 * the same vertical line, with title/progress beside it. RoadmapConnector
 * draws the decorative curve around that fixed axis — the nodes themselves
 * never move left/right.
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

  // Raw completion-based status, computed once and reused — never
  // duplicated elsewhere.
  const statuses = useMemo(() => modules.map(getModuleStatus), [modules]);

  // Four visual states, combining raw completion (statuses[i]) with "is this
  // the learner's current module" via getDisplayStatus (lib/roadmapStatus.ts):
  // CURRENT (red glow/badge) means getCurrentModule()'s pick — "where you are
  // / what to start next" — and always wins over a module's own raw progress,
  // even a barely-started or completely untouched current module. A non-current
  // module with partial progress now reads as its own "in-progress" state
  // instead of being folded into "not-started".
  const displayStatuses = useMemo<DisplayStatus[]>(
    () => modules.map((m, i) => getDisplayStatus(statuses[i], m.id === currentModuleId)),
    [modules, statuses, currentModuleId],
  );

  return (
    <div className="relative py-4">
      {/*
        Mobile: a straight spine (amplitude 0), so centerX=50 of a narrow
        w-20 box lines up with the node with no drawing-room concerns.

        Desktop: the node column is inset sm:pl-[120px] below so the S-curve
        has genuine, self-contained room to bow both left and right of the
        node axis — the connector box (w-[360px], left-0 of this same
        `relative` parent) and the inset are sized together: centerX=50 of
        360px lands at real x=180px, which is exactly where the inset places
        the node's own center (120px padding + 60px half of the 120px node).
        amplitude=25 (25% of 360px) draws a ~90px bow entirely inside that
        360px box — never approaching this container's own edges, so it
        can't overflow the page regardless of how wide the timeline column
        itself grows.

        Both connector wrappers sit at z-0, below the node column at z-10, so
        every segment (any status/color) paints underneath the node circles
        and is hidden by their opaque backgrounds — see RoadmapNode/
        roadmapStatus.ts, where every nodeBg is a fully opaque fill for
        exactly this reason.
      */}
      <div className="absolute left-0 top-0 bottom-0 z-0 w-20 sm:hidden">
        <RoadmapConnector statuses={displayStatuses} amplitude={0} centerX={50} />
      </div>
      <div className="absolute left-0 top-0 bottom-0 z-0 w-[360px] hidden sm:block">
        <RoadmapConnector statuses={displayStatuses} amplitude={25} centerX={50} />
      </div>

      <div className="relative z-10 flex flex-col gap-10 sm:gap-[87px] sm:pl-[120px]">
        {modules.map((module, index) => {
          const isCurrent = module.id === currentModuleId;
          const isSelected = module.id === selectedModuleId;
          return (
            <RoadmapNode
              key={module.id}
              ref={isCurrent ? currentNodeRef : undefined}
              module={module}
              status={displayStatuses[index]}
              index={index}
              isSelected={isSelected}
              onSelect={() => onSelectModule(module.id)}
            />
          );
        })}
      </div>
    </div>
  );
}
