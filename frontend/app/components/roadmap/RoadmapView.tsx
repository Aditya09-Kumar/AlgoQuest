import { useState } from "react";
import { Map as MapIcon } from "lucide-react";
import type { CurriculumResponse } from "~/lib/api";
import {
  getCurrentModule,
  getNextLesson,
  getOverallProgress,
  getSelectedModule,
  getSortedModules,
} from "~/lib/roadmap";
import { RoadmapTimeline } from "~/components/roadmap/RoadmapTimeline";
import { ModuleDetailsPanel } from "~/components/roadmap/ModuleDetailsPanel";

interface RoadmapViewProps {
  /** The curriculum route already redirects unenrolled users away before this
   *  ever renders, so no isEnrolled check is needed here. */
  curriculum: CurriculumResponse;
  /** Jumps to a lesson and switches the page back to the lesson view. */
  onSelectLesson: (lessonId: number) => void;
  /** Switches back to the lesson view without changing which lesson is loaded. */
  onBackToLesson: () => void;
}

export function RoadmapView({ curriculum, onSelectLesson, onBackToLesson }: RoadmapViewProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);

  const { modules } = curriculum;
  const progress = getOverallProgress(curriculum);
  const currentModule = getCurrentModule(curriculum);
  const selectedModule = getSelectedModule(curriculum, selectedModuleId);
  const nextLesson = getNextLesson(curriculum);
  const isCourseComplete = progress.totalLessons > 0 && nextLesson === null;

  if (modules.length === 0) {
    return (
      <div className="max-w-2xl mx-auto rounded-2xl border border-border bg-surface-1 px-6 py-10 text-center">
        <MapIcon className="w-8 h-8 text-muted mx-auto mb-3" />
        <p className="text-foreground font-semibold mb-1">Your roadmap is being built</p>
        <p className="text-sm text-muted">
          Course content hasn&apos;t been published yet — check back soon.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* ── Hero ── */}
      <div className="rounded-2xl border border-border bg-surface-1 px-6 sm:px-8 py-7 mb-8">
        <div className="flex items-center gap-2 mb-1">
          <MapIcon className="w-5 h-5 text-primary" />
          <span className="text-xs font-bold text-primary uppercase tracking-widest">
            Learning Journey
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-6">
          {curriculum.cohort.name}
        </h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-5">
          <div>
            <p className="text-xs text-muted mb-1">Overall Progress</p>
            <p className="text-2xl font-bold text-primary">{progress.percent}%</p>
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Current Module</p>
            <p className="text-sm sm:text-base font-semibold text-foreground truncate">
              {currentModule?.title ?? "—"}
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="text-xs text-muted mb-1">Lessons Completed</p>
            <p className="text-sm sm:text-base font-semibold text-foreground">
              {progress.completedLessons} / {progress.totalLessons}
            </p>
          </div>
        </div>

        <div className="w-full bg-surface-2 rounded-full h-2">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: `${Math.min(progress.percent, 100)}%` }}
          />
        </div>
      </div>

      {/* ── Path + selected module details ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-start">
        <RoadmapTimeline
          modules={getSortedModules(curriculum)}
          currentModuleId={currentModule?.id ?? null}
          selectedModuleId={selectedModule?.id ?? null}
          onSelectModule={setSelectedModuleId}
        />

        <div className="lg:sticky lg:top-6">
          <ModuleDetailsPanel
            module={selectedModule}
            nextLesson={nextLesson}
            isCourseComplete={isCourseComplete}
            onSelectLesson={onSelectLesson}
            onBackToLesson={onBackToLesson}
          />
        </div>
      </div>
    </div>
  );
}
