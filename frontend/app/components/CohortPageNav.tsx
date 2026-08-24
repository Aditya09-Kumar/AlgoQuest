import type { ReactNode } from "react";
import { Link } from "react-router";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Map as MapIcon,
  StickyNote,
  Trophy,
  Sun,
  Moon,
  Bookmark,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "~/lib/theme";
import { UserMenu } from "~/components/auth";
import { GlobalSearch } from "./GlobalSearch";

export type CohortNavTab =
  | "curriculum"
  | "roadmap"
  | "bookmarks"
  | "knowledge-base"
  | "leaderboard"
  | "notes";

interface CohortNavItem {
  tab: CohortNavTab;
  label: string;
  to: (slug: string) => string;
  icon: LucideIcon;
}

// Roadmap deep-links into curriculum's own view switch (?view=roadmap), not a separate route.
const NAV_ITEMS: CohortNavItem[] = [
  { tab: "curriculum", label: "Course", to: (slug) => `/cohort/${slug}/curriculum`, icon: GraduationCap },
  { tab: "roadmap", label: "Roadmap", to: (slug) => `/cohort/${slug}/curriculum?view=roadmap`, icon: MapIcon },
  { tab: "bookmarks", label: "Bookmarks", to: (slug) => `/cohort/${slug}/bookmarks`, icon: Bookmark },
  { tab: "knowledge-base", label: "Knowledge Base", to: (slug) => `/cohort/${slug}/knowledge-base`, icon: BookOpen },
  { tab: "leaderboard", label: "Leaderboard", to: (slug) => `/cohort/${slug}/leaderboard`, icon: Trophy },
  { tab: "notes", label: "My Notes", to: (slug) => `/cohort/${slug}/notes`, icon: StickyNote },
];

/** Exported so pageControls (e.g. Curriculum's Course/Roadmap buttons) can match this styling exactly. */
export const COHORT_TAB_CLASS = {
  base: "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background",
  active: "bg-surface-3 text-foreground", // bg-secondary isn't a real token; this is the actual visible active state
  inactive: "text-muted hover:text-foreground hover:bg-surface-2",
};

interface CohortPageNavProps {
  slug: string;
  cohortName: string;

  /** Whether row 2 (Back to Hub + cohort nav) renders at all. Default true; Hub sets false. */
  showPageNav?: boolean;

  /** Omit when the current page isn't one of the standard tabs (e.g. Hub) — no tab shows as active. */
  activeTab?: CohortNavTab;

  /** Complete, accessible mobile sidebar toggle button — pages own their own sidebar. */
  menuToggle?: ReactNode;

  /** Page-specific controls (e.g. Curriculum's Course/Roadmap/Focus buttons) rendered in row 2. */
  pageControls?: ReactNode;

  /** Standard tabs to omit, for a page supplying its own equivalent via `pageControls`. */
  hideNavItems?: CohortNavTab[];
}

export function CohortPageNav({
  slug,
  cohortName,
  showPageNav = true,
  activeTab,
  menuToggle,
  pageControls,
  hideNavItems,
}: CohortPageNavProps) {
  const visibleNavItems = hideNavItems
    ? NAV_ITEMS.filter((item) => !hideNavItems.includes(item.tab))
    : NAV_ITEMS;

  const { colorMode, toggleColorMode } = useTheme();
  const isDark = colorMode === "dark";
  const logoSrc = isDark ? "/AlgoU_yc_white.png" : "/AlgoU_yc_black.png";

  const { base: tabBase, active: tabActive, inactive: tabInactive } = COHORT_TAB_CLASS;

  const focusRing =
    "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      {/* Row 1 — logo, cohort name, global actions. h-12 logo matches StickyHeader's canonical size. */}
      <div
        className={`w-full px-4 sm:px-6 h-14 flex items-center gap-4 ${
          showPageNav ? "border-b border-border" : ""
        }`}
      >
        {menuToggle}

        <Link to="/" className="shrink-0">
          <img src={logoSrc} alt="AlgoUniversity" className="h-12" />
        </Link>

        <div className="hidden sm:block w-px h-5 bg-border" />

        <span className="hidden sm:block text-sm font-medium text-foreground truncate max-w-[140px] lg:max-w-xs">
          {cohortName}
        </span>

        <div className="flex-1" />

        <div className="flex items-center gap-2 shrink-0">
          <GlobalSearch cohortSlug={slug} />

          <button
            onClick={toggleColorMode}
            aria-label="Toggle color mode"
            className={`w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:text-foreground hover:bg-surface-2 transition-colors ${focusRing}`}
          >
            {colorMode === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <UserMenu />
        </div>
      </div>

      {/* Row 2 — Back to Hub + cohort nav; omitted on Hub via showPageNav. */}
      {showPageNav && (
        <div className="w-full px-4 sm:px-6 h-12 flex items-center overflow-x-auto">
          <nav aria-label="Cohort navigation" className="flex items-center gap-1">
            <Link to={`/cohort/${slug}/hub`} className={`${tabBase} ${tabInactive}`}>
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Back to Hub</span>
            </Link>

            <div className="hidden sm:block w-px h-5 bg-border mx-1" />

            {pageControls}

            {visibleNavItems.map(({ tab, label, to, icon: Icon }) => (
              <Link
                key={tab}
                to={to(slug)}
                aria-current={activeTab === tab ? "page" : undefined}
                className={`${tabBase} ${activeTab === tab ? tabActive : tabInactive}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
