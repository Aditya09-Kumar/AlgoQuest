import { Link } from "react-router";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  StickyNote,
  Trophy,
} from "lucide-react";

interface CohortPageNavProps {
  slug: string;
  cohortName: string;
  activeTab: "curriculum" | "knowledge-base" | "leaderboard" | "notes";

  /** Mobile sidebar toggle button rendered on the left */
  menuToggle?: React.ReactNode;
}

export function CohortPageNav({
  slug,
  cohortName,
  activeTab,
  menuToggle,
}: CohortPageNavProps) {
  const tabBase =
    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors";
  const tabActive = "bg-primary/10 text-primary";
  const tabInactive = "text-muted hover:text-foreground hover:bg-surface-2";

  return (
    <header className="bg-surface-1 border-b border-border h-14 flex items-center px-4 gap-3 shrink-0 z-10">
      {menuToggle}

      <Link
        to="/dashboard"
        className="flex items-center gap-1.5 text-sm text-muted hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Dashboard</span>
      </Link>

      <div className="w-px h-5 bg-border hidden sm:block" />

      <span className="text-sm font-medium text-foreground truncate hidden sm:block max-w-[140px] lg:max-w-xs">
        {cohortName}
      </span>

      <div className="flex-1" />

      <nav className="flex items-center gap-1">
        <Link
          to={`/cohort/${slug}/curriculum`}
          className={`${tabBase} ${activeTab === "curriculum" ? tabActive : tabInactive}`}
        >
          <GraduationCap className="w-4 h-4 shrink-0" />
          <span className="hidden xs:inline sm:inline">Course</span>
        </Link>
        <Link
          to={`/cohort/${slug}/knowledge-base`}
          className={`${tabBase} ${activeTab === "knowledge-base" ? tabActive : tabInactive}`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span className="hidden xs:inline sm:inline">Knowledge Base</span>
        </Link>
        <Link
          to={`/cohort/${slug}/leaderboard`}
          className={`${tabBase} ${activeTab === "leaderboard" ? tabActive : tabInactive}`}
        >
          <Trophy className="w-4 h-4 shrink-0" />
          <span className="hidden xs:inline sm:inline">Leaderboard</span>
        </Link>

        <Link
          to={`/cohort/${slug}/notes`}
          className={`${tabBase} ${activeTab === "notes" ? tabActive : tabInactive}`}
        >
          <StickyNote className="w-4 h-4 shrink-0" />
          <span className="hidden xs:inline sm:inline">My Notes</span>
        </Link>
      </nav>
    </header>
  );
}
