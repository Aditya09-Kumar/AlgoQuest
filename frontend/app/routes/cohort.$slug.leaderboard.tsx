import { useEffect, useState, useCallback } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useAuth } from "~/lib/auth";
import { api, type LeaderboardEntry, type LeaderboardResponse } from "~/lib/api";
import {
  Trophy,
  Medal,
  Flame,
  BookOpen,
  Brain,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Users,
  Star,
  TrendingUp,
  Crown,
  Zap,
} from "lucide-react";
export function meta() {
  return [{ title: "Leaderboard — AlgoUniversity" }];
}
// ─── Avatar helper ───────────────────────────────────────────────────────────
function Avatar({
  src,
  name,
  size = "md",
  ring,
}: {
  src: string;
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
  ring?: "gold" | "silver" | "bronze";
}) {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-14 h-14 text-base", xl: "w-20 h-20 text-2xl" };
  const rings = {
    gold: "ring-2 ring-yellow-400 ring-offset-2 ring-offset-background",
    silver: "ring-2 ring-slate-400 ring-offset-2 ring-offset-background",
    bronze: "ring-2 ring-amber-600 ring-offset-2 ring-offset-background",
  };
  const initials = name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizes[size]} rounded-full object-cover ${ring ? rings[ring] : ""}`}
      />
    );
  }
  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-primary/60 to-primary flex items-center justify-center font-bold text-white ${ring ? rings[ring] : ""}`}
    >
      {initials || "?"}
    </div>
  );
}
// ─── Medal badge ─────────────────────────────────────────────────────────────
function RankBadge({ rank }: { rank: number }) {
  if (rank === 1)
    return <span className="text-xl" title="1st Place">🥇</span>;
  if (rank === 2)
    return <span className="text-xl" title="2nd Place">🥈</span>;
  if (rank === 3)
    return <span className="text-xl" title="3rd Place">🥉</span>;
  return (
    <span className="text-sm font-bold text-muted w-6 text-center">
      #{rank}
    </span>
  );
}
// ─── Podium card (top 3) ──────────────────────────────────────────────────────
function PodiumCard({
  entry,
  position,
}: {
  entry: LeaderboardEntry;
  position: "first" | "second" | "third";
}) {
  const configs = {
    first: {
      order: "order-2",
      height: "h-28",
      gradient: "from-yellow-500/20 to-yellow-600/5",
      border: "border-yellow-500/40",
      glow: "shadow-yellow-500/20",
      ring: "gold" as const,
      medal: "🥇",
      label: "1st",
      avatarSize: "xl" as const,
      textAccent: "text-yellow-400",
    },
    second: {
      order: "order-3",
      height: "h-20",
      gradient: "from-slate-400/20 to-slate-500/5",
      border: "border-slate-400/40",
      glow: "shadow-slate-400/20",
      ring: "silver" as const,
      medal: "🥈",
      label: "2nd",
      avatarSize: "lg" as const,
      textAccent: "text-slate-400",
    },
    third: {
      order: "order-1",
      height: "h-14",
      gradient: "from-amber-600/20 to-amber-700/5",
      border: "border-amber-600/40",
      glow: "shadow-amber-600/20",
      ring: "bronze" as const,
      medal: "🥉",
      label: "3rd",
      avatarSize: "lg" as const,
      textAccent: "text-amber-500",
    },
  };
  const c = configs[position];
  return (
    <div className={`${c.order} flex flex-col items-center gap-2 flex-1 max-w-[180px]`}>
      {/* Avatar + crown for 1st */}
      <div className="relative">
        {position === "first" && (
          <Crown className="absolute -top-5 left-1/2 -translate-x-1/2 w-5 h-5 text-yellow-400 drop-shadow-md" />
        )}
        <Avatar
          src={entry.avatar}
          name={entry.name}
          size={c.avatarSize}
          ring={c.ring}
        />
        {entry.isCurrentUser && (
          <span className="absolute -top-1 -right-1 text-[9px] font-bold bg-primary text-white rounded-full px-1 leading-tight">
            YOU
          </span>
        )}
      </div>
      {/* Name + score */}
      <div className="text-center">
        <p className="text-sm font-semibold text-foreground truncate max-w-[120px]">
          {entry.name}
        </p>
        <p className={`text-xs font-bold ${c.textAccent}`}>{entry.score} pts</p>
      </div>
      {/* Podium stand */}
      <div
        className={`w-full ${c.height} rounded-t-xl border ${c.border} bg-gradient-to-b ${c.gradient} shadow-lg ${c.glow} flex items-center justify-center`}
      >
        <span className="text-2xl">{c.medal}</span>
      </div>
    </div>
  );
}
// ─── Table row (rank 4+) ──────────────────────────────────────────────────────
function LeaderboardRow({ entry }: { entry: LeaderboardEntry }) {
  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3 rounded-xl border transition-all
        ${
          entry.isCurrentUser
            ? "border-primary/50 bg-primary/5 shadow-sm shadow-primary/10 ring-1 ring-primary/20"
            : "border-border bg-surface-1 hover:border-border/80 hover:bg-surface-2"
        }
      `}
    >
      {/* Rank */}
      <div className="w-8 flex justify-center shrink-0">
        <RankBadge rank={entry.rank} />
      </div>
      {/* Avatar */}
      <div className="relative shrink-0">
        <Avatar src={entry.avatar} name={entry.name} size="sm" />
        {entry.isCurrentUser && (
          <span className="absolute -top-1 -right-1 text-[8px] font-bold bg-primary text-white rounded-full px-0.5 leading-tight">
            YOU
          </span>
        )}
      </div>
      {/* Name */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-semibold truncate ${
            entry.isCurrentUser ? "text-primary" : "text-foreground"
          }`}
        >
          {entry.name}
        </p>
        {entry.isCurrentUser && (
          <p className="text-[11px] text-muted">
            Top {entry.percentile !== null ? (100 - entry.percentile).toFixed(0) : "—"}%
          </p>
        )}
      </div>
      {/* Stats grid */}
      <div className="hidden sm:flex items-center gap-4 text-xs text-muted shrink-0">
        <div className="flex items-center gap-1" title="Lessons completed">
          <BookOpen className="w-3.5 h-3.5" />
          <span>{entry.lessonsCompleted}</span>
        </div>
        <div className="flex items-center gap-1" title="Current streak">
          <Flame className="w-3.5 h-3.5 text-orange-400" />
          <span>{entry.currentStreak}d</span>
        </div>
        <div className="flex items-center gap-1" title="MCQ accuracy">
          <Brain className="w-3.5 h-3.5 text-violet-400" />
          <span>{entry.mcqAccuracy}%</span>
        </div>
      </div>
      {/* Score */}
      <div className="text-right shrink-0">
        <p className="text-sm font-bold text-foreground">{entry.score}</p>
        <p className="text-[10px] text-muted">pts</p>
      </div>
    </div>
  );
}
// ─── Current-user rank card ───────────────────────────────────────────────────
function CurrentUserCard({ entry, totalMembers }: { entry: LeaderboardEntry; totalMembers: number }) {
  const topPercent = entry.percentile !== null ? 100 - entry.percentile : null;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/10 to-surface-2 p-5 shadow-lg shadow-primary/10">
      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="relative flex items-center gap-4">
        <Avatar src={entry.avatar} name={entry.name} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-base font-bold text-foreground truncate">{entry.name}</p>
            <span className="text-[10px] font-bold bg-primary text-white rounded-full px-1.5 py-0.5">YOU</span>
          </div>
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="flex items-center gap-1 text-yellow-400 font-semibold">
              <Trophy className="w-3.5 h-3.5" />
              Rank #{entry.rank}
            </span>
            {topPercent !== null && (
              <span className="flex items-center gap-1 text-muted">
                <Star className="w-3.5 h-3.5 text-primary" />
                Top {topPercent.toFixed(0)}% of {totalMembers} learners
              </span>
            )}
          </div>
        </div>
        <div className="text-right shrink-0">
          <p className="text-2xl font-bold text-primary">{entry.score}</p>
          <p className="text-xs text-muted">total pts</p>
        </div>
      </div>
      {/* Mini stats */}
      <div className="relative mt-4 grid grid-cols-3 gap-2">
        <div className="bg-surface-3/60 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <BookOpen className="w-3 h-3 text-blue-400" />
          </div>
          <p className="text-sm font-bold text-foreground">{entry.lessonsCompleted}</p>
          <p className="text-[10px] text-muted">Lessons</p>
        </div>
        <div className="bg-surface-3/60 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <Flame className="w-3 h-3 text-orange-400" />
          </div>
          <p className="text-sm font-bold text-foreground">{entry.currentStreak}d</p>
          <p className="text-[10px] text-muted">Streak</p>
        </div>
        <div className="bg-surface-3/60 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 mb-0.5">
            <Brain className="w-3 h-3 text-violet-400" />
          </div>
          <p className="text-sm font-bold text-foreground">{entry.mcqAccuracy}%</p>
          <p className="text-[10px] text-muted">MCQ Acc.</p>
        </div>
      </div>
    </div>
  );
}
// ─── Loading skeleton ─────────────────────────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      {/* Podium skeleton */}
      <div className="flex items-end justify-center gap-4 mb-8">
        {[80, 100, 60].map((h, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="w-14 h-14 rounded-full bg-surface-3" />
            <div className="w-16 h-3 rounded bg-surface-3" />
            <div className={`w-24 rounded-t-lg bg-surface-3`} style={{ height: h }} />
          </div>
        ))}
      </div>
      {/* Row skeletons */}
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="h-14 rounded-xl bg-surface-2" />
      ))}
    </div>
  );
}
// ─── Main page ────────────────────────────────────────────────────────────────
export default function CohortLeaderboard() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const [data, setData] = useState<LeaderboardResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [loadingPage, setLoadingPage] = useState(false);
  // Auth guard
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(`/signin?redirect=/cohort/${slug}/leaderboard`);
    }
  }, [authLoading, isAuthenticated, navigate, slug]);
  // Initial load
  const fetchLeaderboard = useCallback(
    async (p: number) => {
      if (!slug) return;
      try {
        if (p === 1) setIsLoading(true);
        else setLoadingPage(true);
        const res = await api.getLeaderboard(slug, p, 20);
        setData(res);
        setPage(p);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load leaderboard");
      } finally {
        setIsLoading(false);
        setLoadingPage(false);
      }
    },
    [slug]
  );
  useEffect(() => {
    if (isAuthenticated && slug) {
      fetchLeaderboard(1);
    }
  }, [isAuthenticated, slug, fetchLeaderboard]);
  // ── Loading state ──
  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Nav */}
        <div className="border-b border-border/60 bg-surface-1/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
            <Link
              to={`/cohort/${slug}/hub`}
              className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Hub
            </Link>
            <span className="text-border">/</span>
            <span className="text-sm text-foreground font-medium">Leaderboard</span>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <LoadingSkeleton />
        </div>
      </div>
    );
  }
  // ── Error state ──
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-sm mx-auto px-4">
          <div className="w-16 h-16 rounded-2xl bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">Couldn't load leaderboard</h2>
          <p className="text-muted text-sm mb-6">{error}</p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => fetchLeaderboard(1)}
              className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Retry
            </button>
            <Link
              to={`/cohort/${slug}/hub`}
              className="px-4 py-2 rounded-xl border border-border text-foreground text-sm font-semibold hover:bg-surface-2 transition-colors"
            >
              Back to Hub
            </Link>
          </div>
        </div>
      </div>
    );
  }
  // ── Empty state ──
  if (!data || data.totalMembers === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="border-b border-border/60 bg-surface-1/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
            <Link
              to={`/cohort/${slug}/hub`}
              className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground"
            >
              <ChevronLeft className="w-4 h-4" />
              Hub
            </Link>
          </div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-24 text-center">
          <div className="w-20 h-20 rounded-2xl bg-surface-2 flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-muted" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">No learners yet</h2>
          <p className="text-muted max-w-md mx-auto">
            This cohort's leaderboard is empty. Be the first to start completing lessons!
          </p>
        </div>
      </div>
    );
  }
  const { cohort, totalMembers, currentUserEntry, podium, entries, totalPages, hasNextPage } = data;
  return (
    <div className="min-h-screen bg-background">
      {/* ── Sticky nav ── */}
      <div className="border-b border-border/60 bg-surface-1/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <Link
            to={`/cohort/${slug}/hub`}
            className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Hub</span>
          </Link>
          <span className="text-border">/</span>
          <span className="text-sm text-foreground font-medium truncate">{cohort.name}</span>
          <div className="flex-1" />
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <Users className="w-3.5 h-3.5" />
            <span>{totalMembers} learners</span>
          </div>
        </div>
      </div>
      {/* ── Hero header ── */}
      <div className="relative overflow-hidden bg-gradient-to-b from-surface-2 to-background border-b border-border/40">
        {/* Decorative circles */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-4 text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-4">
            <Trophy className="w-3.5 h-3.5 text-yellow-400" />
            <span className="text-xs font-semibold text-yellow-400 uppercase tracking-widest">
              Leaderboard
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
            {cohort.icon && <span className="mr-2">{cohort.icon}</span>}
            {cohort.name}
          </h1>
          <p className="text-muted text-sm">Top performers this cohort</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* ── Current user card (if not in top-3) ── */}
        {currentUserEntry && currentUserEntry.rank > 3 && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-primary" />
              <h2 className="text-xs font-semibold text-muted uppercase tracking-widest">Your Standing</h2>
            </div>
            <CurrentUserCard entry={currentUserEntry} totalMembers={totalMembers} />
          </section>
        )}
        {/* ── Score breakdown legend ── */}
        <section className="rounded-xl border border-border bg-surface-1 p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-muted" />
            <h2 className="text-xs font-semibold text-muted uppercase tracking-widest">
              How scores are calculated
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="flex items-center gap-2 bg-surface-2 rounded-lg px-3 py-2">
              <BookOpen className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span className="text-muted">Lesson <span className="text-foreground font-semibold">×10 pts</span></span>
            </div>
            <div className="flex items-center gap-2 bg-surface-2 rounded-lg px-3 py-2">
              <Brain className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span className="text-muted">MCQ correct <span className="text-foreground font-semibold">×5 pts</span></span>
            </div>
            <div className="flex items-center gap-2 bg-surface-2 rounded-lg px-3 py-2">
              <Flame className="w-3.5 h-3.5 text-orange-400 shrink-0" />
              <span className="text-muted">Streak day <span className="text-foreground font-semibold">×3 pts</span></span>
            </div>
            <div className="flex items-center gap-2 bg-surface-2 rounded-lg px-3 py-2">
              <Star className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
              <span className="text-muted">Active day <span className="text-foreground font-semibold">×1 pt</span></span>
            </div>
          </div>
        </section>
        {/* ── Podium ── */}
        {podium.length > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-6">
              <Medal className="w-4 h-4 text-yellow-400" />
              <h2 className="text-xs font-semibold text-muted uppercase tracking-widest">Top Performers</h2>
            </div>
            {/* If top-3 user is current user, show their card above podium */}
            {currentUserEntry && currentUserEntry.rank <= 3 && (
              <div className="mb-6">
                <CurrentUserCard entry={currentUserEntry} totalMembers={totalMembers} />
              </div>
            )}
            {/* Podium visual */}
            <div className="flex items-end justify-center gap-2 sm:gap-4 pt-8">
              {podium.length >= 3 && (
                <PodiumCard entry={podium[2]} position="third" />
              )}
              {podium.length >= 1 && (
                <PodiumCard entry={podium[0]} position="first" />
              )}
              {podium.length >= 2 && (
                <PodiumCard entry={podium[1]} position="second" />
              )}
            </div>
          </section>
        )}
        {/* ── Table (rank 4+) ── */}
        {(entries.length > 0 || (podium.length < 4 && totalMembers > 3)) && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-4 h-4 text-muted" />
              <h2 className="text-xs font-semibold text-muted uppercase tracking-widest">
                Rankings {podium.length > 0 ? `(#4 and beyond)` : ""}
              </h2>
            </div>
            {loadingPage ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : entries.length === 0 ? (
              <div className="text-center py-12 text-muted text-sm">
                No more entries on this page.
              </div>
            ) : (
              <div className="space-y-2">
                {entries.map((entry) => (
                  <LeaderboardRow key={entry.userId} entry={entry} />
                ))}
              </div>
            )}
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
                <button
                  onClick={() => fetchLeaderboard(page - 1)}
                  disabled={page <= 1 || loadingPage}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border text-sm font-medium text-muted hover:text-foreground hover:bg-surface-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <span className="text-xs text-muted">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => fetchLeaderboard(page + 1)}
                  disabled={!hasNextPage || loadingPage}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-border text-sm font-medium text-muted hover:text-foreground hover:bg-surface-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
