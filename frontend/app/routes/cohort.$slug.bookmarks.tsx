import { useState, useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useAuth } from "~/lib/auth";
import { useTheme } from "~/lib/theme";
import { api, type BookmarkedLesson } from "~/lib/api";
import { ArrowLeft, Bookmark, Loader2, PlayCircle, ArrowRight, Sun, Moon, LayoutDashboard, Layers, User, LogOut, ChevronLeft } from "lucide-react";

export function meta() {
  return [{ title: "Saved Lessons — AlgoUniversity" }];
}





// ─── User initials helper ─────────────────────────────────────────────────────
function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// ─── Top Navigation Bar ───────────────────────────────────────────────────────
function TopNav({
  slug,
  cohortName,
}: {
  slug: string;
  cohortName: string;
}) {
  const { user, logout } = useAuth();
  const { colorMode, toggleColorMode } = useTheme();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    navigate("/");
  };

  const userInitials = user ? getInitials(user.name || user.email) : "?";

  const tabBase =
    "text-sm font-medium transition-colors duration-150 hover:text-foreground";
  const tabInactive = "text-muted";
  const tabActive =
    "text-foreground bg-secondary rounded-md px-3 py-1.5";

  return (
    <header className="force-dark sticky top-0 z-30 border-b border-zinc-800 bg-zinc-900/90 backdrop-blur-md">
      {/* ── Header ── */}
      <header className="bg-zinc-900 border-b border-zinc-800 h-14 flex items-center justify-between px-4 shrink-0 z-10">
        <div className="flex items-center gap-3">
          <button

            className="lg:hidden p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-surface-2 transition-colors"
            aria-label="Toggle sidebar"
          >
          </button>
          <div className="py-3">
            <Link to="/">
              <img src="/AlgoU_yc_white.png" alt="AlgoUniversity" className="h-12" />
            </Link>
          </div>
        </div>

        {/* Right: theme toggle + user avatar + dropdown */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleColorMode}
            aria-label="Toggle color mode"
            className="w-8 h-8 flex items-center justify-center rounded-lg text-muted hover:text-foreground hover:bg-surface-2 transition-colors"
          >
            {colorMode === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        <div className="relative shrink-0" ref={dropdownRef}>
          <button
            id="user-menu-btn"
            onClick={() => setDropdownOpen((o) => !o)}
            className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
            aria-label="User menu"
            aria-haspopup="true"
            aria-expanded={dropdownOpen}
          >
            {userInitials}
          </button>

          {/* Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-border bg-surface-1 shadow-xl shadow-black/40 overflow-hidden z-50">
              {/* User info */}
              <div className="px-4 py-3 border-b border-border/50">
                <p className="text-sm font-semibold text-foreground truncate">
                  {user?.name || "User"}
                </p>
                <p className="text-xs text-muted truncate mt-0.5">
                  {user?.email || ""}
                </p>
              </div>

              {/* Menu items */}
              <div className="py-1.5">
                <Link
                  to="/dashboard"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-surface-2 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4 text-muted" />
                  Dashboard
                </Link>
                <Link
                  to="/showcase"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-surface-2 transition-colors"
                >
                  <Layers className="w-4 h-4 text-muted" />
                  Showcase
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-surface-2 transition-colors"
                >
                  <User className="w-4 h-4 text-muted" />
                  Profile
                </Link>
              </div>

              {/* Sign out */}
              <div className="border-t border-border/50 py-1.5">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-primary hover:bg-primary/5 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
        </div>

      </header>

      <div className="w-full px-4 h-12 flex items-center gap-4">
        {/* Center nav */}
        <nav className="flex items-center gap-1 flex-1">
          {/* Back to Hub — hidden on mobile */}
          <Link
            to={`/cohort/${slug}/hub`}
            className={`hidden sm:flex items-center gap-1.5 ${tabBase} ${tabInactive} mr-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Back to Hub
          </Link>

          {/* Divider */}
          <span className="hidden sm:block text-border mx-1">|</span>

          {/* Course-through-Leaderboard group — pushed to the right via ml-auto */}
          <div className="flex items-center gap-1 sm:ml-auto">
            <Link
              to={`/cohort/${slug}/curriculum`}
              className={`${tabBase} ${tabInactive} px-3 py-1.5 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
            >
              Course
            </Link>

            <Link
              to={`/cohort/${slug}/curriculum?view=roadmap`}
              className={`${tabBase} ${tabInactive} px-3 py-1.5 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
            >
              Roadmap
            </Link>

            {/* Active: Bookmarks */}
            <span className={`${tabBase} ${tabActive}`}>
              Bookmarks
            </span>

            <Link
              to={`/cohort/${slug}/knowledge-base`}
              className={`${tabBase} ${tabInactive} px-3 py-1.5 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
            >
              Knowledge Base
            </Link>

            <Link
              to={`/cohort/${slug}/leaderboard`}
              className={`${tabBase} ${tabInactive} px-3 py-1.5 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50`}
            >
              Leaderboard
            </Link>
          </div>
        </nav>
        </div>  
    </header>
  );
}


export default function BookmarksPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  const [bookmarks, setBookmarks] = useState<BookmarkedLesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cohortName, setCohortName] = useState("");

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate(`/signin?redirect=/cohort/${slug}/bookmarks`);
    }
  }, [authLoading, isAuthenticated, navigate, slug]);

  useEffect(() => {
    if (!isAuthenticated || !slug) return;
    const load = async () => {
      try {
        const [bookmarksData, curriculumData] = await Promise.all([
          api.getBookmarks(),
          api.getCurriculum(slug),
        ]);
        setBookmarks(bookmarksData.bookmarks.filter(b => b.cohortSlug === slug));
        setCohortName(curriculumData.cohort.name);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load bookmarks");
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

  if (error) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>
        <Link to={`/cohort/${slug}/hub`} className="text-sm text-primary hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Hub
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopNav slug={slug!} cohortName={cohortName} />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2 mb-1">
              <Bookmark className="w-6 h-6 text-primary" />
              Saved Lessons
            </h1>
            <p className="text-muted">
              Quickly revisit lessons you've bookmarked for later.
            </p>
          </div>

          {bookmarks.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface-1 p-12 text-center">
              <div className="w-16 h-16 rounded-full bg-surface-2 flex items-center justify-center mx-auto mb-4">
                <Bookmark className="w-8 h-8 text-muted" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No saved lessons
              </h3>
              <p className="text-muted max-w-sm mx-auto mb-6">
                You haven't bookmarked any lessons in this course yet.
              </p>
              <Link to={`/cohort/${slug}/curriculum`}>
                <button className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition-colors">
                  Go to Curriculum
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarks.map((bookmark) => (
                <div key={bookmark.id} className="flex flex-col rounded-xl border border-border bg-surface-1 p-5 hover:border-primary/50 transition-colors h-full">
                  <div className="flex items-start gap-4 mb-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500/10 to-red-500/5 border border-red-500/20 flex items-center justify-center shrink-0">
                      <PlayCircle className="w-6 h-6 text-red-500" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-foreground line-clamp-2">
                        {bookmark.lessonTitle}
                      </h3>
                      <p className="text-xs text-muted mt-1 truncate">
                        {bookmark.cohortName}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/cohort/${slug}/curriculum?lesson=${bookmark.lessonId}`}
                    className="block w-full mt-auto"
                  >
                    <button className="w-full inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-primary bg-primary/10 hover:bg-primary/20 px-4 py-2.5 rounded-xl transition-colors">
                      Review Lesson
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
