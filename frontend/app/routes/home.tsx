import { useState, useEffect } from "react";
import { useLoaderData, Link } from "react-router";
import { api, type Cohort } from "~/lib/api";
import { useAuth } from "~/lib/auth";
import { Footer } from "~/components/layout";
import { StickyHeader, LogoMarquee } from "~/components/vsl";
import { StatsSection } from "~/components/sections";
import { Container, Section, Button, Card, CardContent } from "~/components/ui";
import { ScrollReveal, StaggerContainer, StaggerItem } from "~/components/animations";
import { Play, ArrowRight, Clock, CheckCircle2, Users, BookOpen, Zap } from "lucide-react";
import { cn } from "~/lib/utils";

const LANDING_VIDEO_URL = "https://www.youtube.com/embed/shdZxDCQffU";

const LEVEL_STYLES: Record<string, string> = {
  Beginner: "bg-green-500/20 text-green-400 border-green-500/30",
  Intermediate: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

export async function loader() {
  const [cohortsResponse, content] = await Promise.all([
    api.getCohorts().catch(() => ({ cohorts: [] })),
    api.getLandingPageContent().catch(() => null),
  ]);
  return { cohorts: cohortsResponse.cohorts, content };
}

export function meta() {
  const title = "AlgoUniversity | Elevate";
  const description =
    "Join our cohort programs to master AI Engineering, System Design, and AI Development. Build production-ready applications & systems with live mentorship from FAANG engineers.";
  const image = "/android-chrome-512x512.png";

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export default function Home() {
  const { cohorts: allCohorts, content } = useLoaderData<typeof loader>();
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  // Client-side enrolled cohorts — requires auth token, can't run in loader
  const [enrolledCohorts, setEnrolledCohorts] = useState<Cohort[]>([]);
  const [enrollmentsLoaded, setEnrollmentsLoaded] = useState(false);

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      setEnrolledCohorts([]);
      setEnrollmentsLoaded(true);
      return;
    }

    api
      .getEnrollments()
      .then(({ enrollments }) => {
        const activeSlugs = new Set(
          enrollments.filter((e) => e.status === "active").map((e) => e.cohortSlug)
        );
        setEnrolledCohorts(allCohorts.filter((c) => activeSlugs.has(c.slug)));
      })
      .catch(() => setEnrolledCohorts([]))
      .finally(() => setEnrollmentsLoaded(true));
  }, [isAuthenticated, authLoading, allCohorts]);

  const hero = content?.hero;
  const countdown = content?.countdown;

  const enrollmentDeadline = countdown?.enrollmentDeadline
    ? new Date(countdown.enrollmentDeadline)
    : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  return (
    <div className="min-h-screen bg-background">
      <StickyHeader
        alwaysVisible
        countdownDate={enrollmentDeadline}
        urgencyText="Limited Seats"
      />

      {/* Two-column Hero */}
      {hero && (
        <HeroSection
          headline={hero.headline}
          subheadline={hero.subheadline}
          ctaText={hero.ctaText}
          ctaHref={hero.ctaHref}
          urgencyText={hero.urgencyText}
          posterUrl={"posterUrl" in hero ? (hero as { posterUrl?: string }).posterUrl : undefined}
          videoUrl={LANDING_VIDEO_URL}
        />
      )}

      {/* Company marquee — alumni credibility */}
      <LogoMarquee
        logos={content?.companies?.length ? content.companies : undefined}
        title="Our alumni work at top companies"
        twoRows={false}
        speed={30}
      />

      {/* Stats */}
      <StatsSection stats={content?.stats ?? undefined} />

      {/* Enrolled Programs — only shown when authenticated and has active enrollments */}
      {enrollmentsLoaded && enrolledCohorts.length > 0 && (
        <Section id="cohorts" variant="muted" padding="md">
          <Container>
            <ScrollReveal>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                <div>
                  <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-3 py-1 mb-3">
                    <Zap className="w-3 h-3 text-primary" />
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">Your Programs</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                    Continue Learning
                  </h2>
                  <p className="text-muted text-sm mt-1">
                    {enrolledCohorts.length === 1
                      ? "You're enrolled in 1 program"
                      : `You're enrolled in ${enrolledCohorts.length} programs`}
                  </p>
                </div>
                <Link to="/dashboard">
                  <Button variant="ghost" size="sm" className="gap-1.5 text-muted hover:text-foreground">
                    View Dashboard
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              </div>
            </ScrollReveal>

            <StaggerContainer
              className={cn(
                "grid gap-4",
                enrolledCohorts.length === 1 && "max-w-lg",
                enrolledCohorts.length === 2 && "sm:grid-cols-2 max-w-3xl",
                enrolledCohorts.length >= 3 && "sm:grid-cols-2 lg:grid-cols-3"
              )}
            >
              {enrolledCohorts.map((cohort) => (
                <StaggerItem key={cohort.id}>
                  <EnrolledCohortCard cohort={cohort} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Container>
        </Section>
      )}

      {/* All Cohorts — always visible, no CTA button */}
      {allCohorts.length > 0 && (
        <Section id="upcoming-cohorts" variant="default" padding="md">
          <Container>
            <ScrollReveal>
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Upcoming Cohorts
                </h2>
                <p className="text-muted text-base sm:text-lg max-w-2xl mx-auto">
                  Intensive, mentor-led programs designed to help you crack top tech companies.
                </p>
              </div>
            </ScrollReveal>

            <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allCohorts.map((cohort) => {
                const maxEnrolled = Math.max(...allCohorts.map((c) => c.enrolledCount));
                const isFeatured = cohort.enrolledCount === maxEnrolled;
                return (
                  <StaggerItem key={cohort.id}>
                    <CohortInfoCard cohort={cohort} isFeatured={isFeatured} />
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </Container>
        </Section>
      )}

      <Footer contact={content?.contact} />
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaHref: string;
  urgencyText?: string;
  posterUrl?: string;
  videoUrl: string;
}

function HeroSection({ headline, subheadline, ctaText, ctaHref, urgencyText, posterUrl, videoUrl }: HeroProps) {
  const [showVideo, setShowVideo] = useState(false);
  const { isAuthenticated, isLoading: authLoading } = useAuth();

  return (
    <section className="relative bg-black overflow-hidden">
      {/* Background video */}
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        >
          <source
            src="https://d1lrk9cp1c3gxw.cloudfront.net/static/nurture/images/optimized/hero-video.mp4"
            type="video/mp4"
          />
        </video>
        {/* Dark overlay so text stays readable */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <Container>
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10 xl:gap-16 pt-28 pb-16 sm:pt-32 sm:pb-20">

          {/* Left: copy */}
          <div className="flex-1 w-full text-left">
            {urgencyText && (
              <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                <span className="text-sm font-medium text-primary">{urgencyText}</span>
              </div>
            )}

            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6">
              {headline}
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/60 mb-8 max-w-xl leading-relaxed">
              {subheadline}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link to={!authLoading && isAuthenticated ? ctaHref : "/signin"}>
                <Button size="lg" glow className="w-full sm:w-auto px-8 py-4 text-base relative overflow-hidden group">
                  <span className="relative z-10">{ctaText}</span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </Button>
              </Link>
              {!authLoading && isAuthenticated && (
                <a href="#cohorts">
                  <Button size="lg" variant="secondary" className="w-full sm:w-auto px-8 py-4 text-base">
                    View Curriculum
                  </Button>
                </a>
              )}
            </div>
          </div>

          {/* Right: video */}
          <div className="flex-1 w-full max-w-xl lg:max-w-none">
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-primary/15 via-primary/10 to-primary/15 rounded-2xl blur-xl opacity-70" />
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60">
                {!showVideo ? (
                  <button
                    type="button"
                    className="absolute inset-0 w-full h-full flex items-center justify-center group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    onClick={() => setShowVideo(true)}
                    aria-label="Play video"
                  >
                    {posterUrl ? (
                      <img src={posterUrl} alt="Video thumbnail" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-surface-2 to-surface-3" />
                    )}
                    <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/50 group-hover:shadow-primary/80 group-hover:scale-105 transition-all duration-200">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-1" fill="white" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/30 animate-ping" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                      <p className="text-white font-semibold text-sm sm:text-base">Why AlgoUniversity?</p>
                    </div>
                  </button>
                ) : (
                  <iframe
                    src={`${videoUrl}?autoplay=1&rel=0`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                    title="Why AlgoUniversity?"
                  />
                )}
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

// ─── Enrolled Cohort Card ────────────────────────────────────────────────────

function EnrolledCohortCard({ cohort }: { cohort: Cohort }) {
  const levelStyle = LEVEL_STYLES[cohort.level] ?? LEVEL_STYLES.Intermediate;

  return (
    <Card className="group relative h-full overflow-hidden transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/60 via-primary to-primary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-foreground text-base leading-tight truncate">{cohort.name}</h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Clock className="w-3 h-3" />
                  {cohort.duration}
                </span>
                <span className="text-muted/40">·</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${levelStyle}`}>
                  {cohort.level}
                </span>
              </div>
            </div>
          </div>
          <span className="flex items-center gap-1 text-xs font-medium text-green-400 bg-green-500/10 border border-green-500/20 px-2.5 py-1 rounded-full flex-shrink-0">
            <CheckCircle2 className="w-3 h-3" />
            Enrolled
          </span>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-2">{cohort.description}</p>

        <div className="flex items-center gap-3 mb-4 text-xs text-muted">
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {cohort.enrolledCount.toLocaleString()}+ peers
          </span>
        </div>

        <Link to="/dashboard">
          <Button variant="outline" className="w-full group/btn text-sm py-2.5">
            Explore Program
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}

// ─── Cohort Info Card (no button, always visible) ────────────────────────────

function CohortInfoCard({ cohort, isFeatured }: { cohort: Cohort; isFeatured?: boolean }) {
  const levelStyle = LEVEL_STYLES[cohort.level] ?? LEVEL_STYLES.Intermediate;

  return (
    <Card
      className={cn(
        "h-full flex flex-col transition-all duration-300",
        isFeatured
          ? "border-primary/50 shadow-lg shadow-primary/10"
          : "hover:border-border/80"
      )}
    >
      <CardContent className="flex flex-col flex-1 p-6">
        {/* Top row */}
        <div className="flex items-start justify-between mb-5">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>
          <span className="flex items-center gap-1.5 text-xs text-muted bg-surface-2 border border-border px-2.5 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {cohort.duration}
          </span>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-3">{cohort.name}</h3>
        <p className="text-muted text-sm leading-relaxed flex-1">{cohort.description}</p>

        {/* Level row — no button */}
        <div className="flex items-center justify-between pt-5 mt-5 border-t border-border">
          <span className="text-xs text-muted uppercase tracking-wider">Level</span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${levelStyle}`}>
            {cohort.level}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
