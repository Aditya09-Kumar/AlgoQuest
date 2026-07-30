import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useAuth } from "~/lib/auth";
import { api, type CurriculumResponse } from "~/lib/api";
import {
  getCurrentModule,
  getNextLesson,
  getOverallProgress,
  getSelectedModule,
  getSortedModules,
} from "~/lib/roadmap";
import { RoadmapTimeline } from "~/components/roadmap/RoadmapTimeline";
import { ModuleDetailsPanel } from "~/components/roadmap/ModuleDetailsPanel";
import { ArrowLeft, Loader2, Lock, Map } from "lucide-react";

export function meta() {
  return [{ title: "Learning Roadmap — AlgoUniversity" }];
}

export default function CohortRoadmap() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const [curriculum, setCurriculum] = useState<CurriculumResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Null means "no explicit choice yet" — getSelectedModule falls back to the
  // current module in that case, so this never needs an initializing effect.
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(`/signin?redirect=/cohort/${slug}/roadmap`);
    }
  }, [authLoading, isAuthenticated, navigate, slug]);

  useEffect(() => {
    if (!isAuthenticated || !slug) return;

    api
      .getCurriculum(slug)
      .then(setCurriculum)
      .catch((err) =>
        setError(err instanceof Error ? err.message : "Failed to load roadmap"),
      )
      .finally(() => setIsLoading(false));
  }, [isAuthenticated, slug]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !curriculum) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">
            {error ?? "Roadmap not found."}
          </p>
          <Link
            to={slug ? `/cohort/${slug}/hub` : "/dashboard"}
            className="text-primary underline text-sm"
          >
            Back to Hub
          </Link>
        </div>
      </div>
    );
  }

  const { cohort, isEnrolled, modules } = curriculum;
  const progress = isEnrolled ? getOverallProgress(curriculum) : null;
  const currentModule = isEnrolled ? getCurrentModule(curriculum) : null;
  const selectedModule = isEnrolled ? getSelectedModule(curriculum, selectedModuleId) : null;
  const nextLesson = isEnrolled ? getNextLesson(curriculum) : null;
  const isCourseComplete = !!progress && progress.totalLessons > 0 && nextLesson === null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-16">
        {/* ── Back button ── */}
        <Link
          to={`/cohort/${slug}/hub`}
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Hub
        </Link>

        {/* ── Header ── */}
        <div className="mb-8">
          <p className="text-sm text-muted mb-1 truncate">{cohort.name}</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
            Learning Roadmap
          </h1>
        </div>

        {!isEnrolled ? (
          /* ── Not enrolled ── */
          <div className="flex items-start gap-3 px-4 py-3.5 rounded-xl border border-yellow-500/25 bg-yellow-500/5 text-sm">
            <Lock className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
            <span className="text-muted">
              You&apos;re not enrolled in this cohort.{" "}
              <Link
                to={`/cohort/${slug}`}
                className="text-yellow-500 underline underline-offset-2 hover:text-yellow-400"
              >
                View plans →
              </Link>
            </span>
          </div>
        ) : modules.length === 0 ? (
          /* ── Empty state: no published content yet ── */
          <div className="rounded-2xl border border-border bg-surface-1 px-6 py-10 text-center">
            <Map className="w-8 h-8 text-muted mx-auto mb-3" />
            <p className="text-foreground font-semibold mb-1">
              Your roadmap is being built
            </p>
            <p className="text-sm text-muted">
              Course content hasn&apos;t been published yet — check back soon.
            </p>
          </div>
        ) : (
          <>
            {/* ── Progress section ── */}
            {progress && (
              <div className="rounded-2xl border border-border bg-surface-1 px-6 py-6 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted">Overall Progress</span>
                  <span className="text-sm font-bold text-primary">
                    {progress.percent}%
                  </span>
                </div>
                <div className="w-full bg-surface-2 rounded-full h-2 mb-2">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(progress.percent, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-muted">
                  {progress.completedLessons} of {progress.totalLessons} lessons
                  complete
                </p>
              </div>
            )}

            {/* ── Timeline + Module Details ── */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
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
                  cohortSlug={slug!}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
