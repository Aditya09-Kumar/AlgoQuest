import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useAuth } from "~/lib/auth";
import {
  api,
  type Cohort,
  type Enrollment,
  type CalendarEvent,
} from "~/lib/api";
import {
  ArrowRight,
  ArrowLeft,
  Loader2,
  Lock,
  PlayCircle,
  BookOpen,
  Trophy,
} from "lucide-react";
import { CourseCalendar } from "~/components/CourseCalendar";

export function meta() {
  return [{ title: "Course Hub — AlgoUniversity" }];
}

export default function CohortHub() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const [cohort, setCohort] = useState<Cohort | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(`/signin?redirect=/cohort/${slug}/hub`);
    }
  }, [authLoading, isAuthenticated, navigate, slug]);

  useEffect(() => {
    if (!isAuthenticated || !slug) return;

    const load = async () => {
      try {
        const [cohortRes, enrollmentsRes] = await Promise.all([
          api.getCohortBySlug(slug),
          api.getEnrollments(),
        ]);
        setCohort(cohortRes.cohort);

        const enrolled = enrollmentsRes.enrollments.some(
          (e: Enrollment) =>
            e.cohortSlug === slug &&
            (e.status === "active" || e.status === "completed")
        );
        setIsEnrolled(enrolled);

        if (enrolled) {
          api
            .getCalendarEvents(slug)
            .then((res) => setCalendarEvents(res.events))
            .catch(() => setCalendarEvents([]));

        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load cohort");
      } finally {
        setIsLoading(false);
      }
    };

    load();
  }, [isAuthenticated, slug]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !cohort) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">{error ?? "Cohort not found."}</p>
          <Link to="/dashboard" className="text-primary underline text-sm">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* ── Nav ── */}
      <div className="border-b border-border/60 bg-surface-1/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <Link
            to="/dashboard"
            className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Link>
          <span className="text-border">/</span>
          <span className="text-sm text-foreground font-medium truncate">
            {cohort.name}
          </span>
        </div>
      </div>

<<<<<<< Updated upstream
      {/* ── Hero ── */}
      <div className={`relative bg-gradient-to-br ${cohort.color} overflow-hidden`}>
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <span className="text-5xl mb-5 block">{cohort.icon}</span>
          <p className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">
            {cohort.level} &nbsp;·&nbsp; {cohort.duration}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 leading-tight">
            {cohort.name}
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-lg leading-relaxed">
            {cohort.description}
          </p>
=======
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 space-y-6">
        {/* ── Hero card ── */}
        <div className="rounded-2xl border border-border bg-surface-1 px-6 sm:px-8 py-8">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <div className="min-w-0">
              <div className="flex items-center gap-3 flex-wrap mb-4">
                <span
                  className={`text-xs font-bold uppercase tracking-wide px-2.5 py-1 rounded-full ${levelBadgeColor}`}
                >
                  {cohort.level}
                </span>
                <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                  <Clock className="w-4 h-4" />
                  {cohort.duration}
                </span>
                {typeof cohort.enrolledCount === "number" && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                    <Users className="w-4 h-4" />
                    {cohort.enrolledCount.toLocaleString()}+ Students
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground mb-3 leading-tight">
                {cohort.name}
              </h1>
              <p className="text-muted text-sm sm:text-base max-w-lg leading-relaxed">
                {cohort.description}
              </p>
            </div>

            {isEnrolled && (
              <Link
                to={`/cohort/${slug}/curriculum`}
                className="shrink-0 inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                Continue Learning
                <PlayCircle className="w-4 h-4" />
              </Link>
            )}
          </div>
>>>>>>> Stashed changes
        </div>
      </div>

      {/* ── Main content ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 pb-16 space-y-8">

        {/* Not-enrolled banner */}
        {!isEnrolled && (
          <div className="flex items-start gap-3 px-4 py-3.5 rounded-xl border border-yellow-500/25 bg-yellow-500/5 text-sm">
            <Lock className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
            <span className="text-muted">
              You&apos;re not enrolled.{" "}
              <Link
                to={`/cohort/${slug}`}
                className="text-yellow-500 underline underline-offset-2 hover:text-yellow-400"
              >
                View plans →
              </Link>
            </span>
          </div>
        )}

        {/* ── Lessons ── */}
        <section>
          {isEnrolled ? (
            <Link
              to={`/cohort/${slug}/curriculum`}
              className="group block rounded-2xl border border-border bg-surface-1 px-6 py-5 hover:border-primary/40 hover:bg-surface-2 transition-all w-full"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                  <PlayCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Course Curriculum</p>
                  <p className="text-xs text-muted mt-0.5">Videos, notes &amp; quizzes</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:gap-3 transition-all">
                Go to Course <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ) : (
            <div className="block rounded-2xl border border-border bg-surface-1 px-6 py-5 opacity-60 w-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <PlayCircle className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Course Curriculum</p>
                  <p className="text-xs text-muted mt-0.5">Videos, notes &amp; quizzes</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Lock className="w-3.5 h-3.5" /> Enroll to unlock
              </span>
            </div>
          )}
        </section>

        {/* ── Calendar ── */}
        {isEnrolled ? (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-semibold text-muted uppercase tracking-widest">
                Schedule
              </h2>
            </div>
            <CourseCalendar events={calendarEvents} cohortSlug={slug!} />
          </section>
        ) : (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-semibold text-muted uppercase tracking-widest">
                Schedule
              </h2>
            </div>
            <div className="rounded-2xl border border-border bg-surface-1 px-6 py-5 opacity-60 w-full">
              <p className="text-sm text-muted mb-3">Track when new classes, notes and quizzes drop.</p>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Lock className="w-3.5 h-3.5" /> Enroll to unlock
              </span>
            </div>
          </section>
        )}

        {/* ── Knowledge Base card ── */}
        {cohort.hasKnowledgeBase && (
          <section>
            {isEnrolled ? (
              <Link
                to={`/cohort/${slug}/knowledge-base`}
                className="group block rounded-2xl border border-border bg-surface-1 px-6 py-5 hover:border-violet-500/40 hover:bg-surface-2 transition-all w-full"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0 group-hover:bg-violet-500/20 transition-colors">
                    <BookOpen className="w-5 h-5 text-violet-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {cohort.knowledgeBaseTitle ?? "Knowledge Base"}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {cohort.knowledgeBaseDescription || "Guides and references curated by the mentors."}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-violet-500 group-hover:gap-3 transition-all">
                  Browse Articles <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ) : (
              <div className="block rounded-2xl border border-border bg-surface-1 px-6 py-5 opacity-60 w-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5 text-violet-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {cohort.knowledgeBaseTitle ?? "Knowledge Base"}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {cohort.knowledgeBaseDescription || "Guides and references curated by the mentors."}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <Lock className="w-3.5 h-3.5" /> Enroll to unlock
                </span>
              </div>
            )}
          </section>
        )}

         {/* ── Leaderboard card ── */}
        <section>
          {isEnrolled ? (
            <Link
              to={`/cohort/${slug}/leaderboard`}
              className="group block rounded-2xl border border-border bg-surface-1 px-6 py-5 hover:border-yellow-500/40 hover:bg-surface-2 transition-all w-full"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center shrink-0 group-hover:bg-yellow-500/20 transition-colors">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Cohort Leaderboard</p>
                  <p className="text-xs text-muted mt-0.5">See how you rank against your peers</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-yellow-500 group-hover:gap-3 transition-all">
                View Leaderboard <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ) : (
            <div className="block rounded-2xl border border-border bg-surface-1 px-6 py-5 opacity-60 w-full">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-yellow-500/10 flex items-center justify-center shrink-0">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                </div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Cohort Leaderboard</p>
                  <p className="text-xs text-muted mt-0.5">See how you rank against your peers</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <Lock className="w-3.5 h-3.5" /> Enroll to unlock
              </span>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
