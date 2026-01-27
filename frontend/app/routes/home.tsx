import { Link, useLoaderData } from "react-router";
import type { Cohort } from "~/data/cohorts";
import {
  api,
  type LandingPageContent,
} from "~/lib/api";
import { ArrowRight, BookOpen, Users, Award, Rocket, Check, FileText, Video, MessageCircle, Gift, Frown, XCircle, RefreshCw, Compass, Clock, TrendingUp, Star } from "lucide-react";
import { Container, Section, Button, Card, CardContent, Badge } from "~/components/ui";
import { ScrollReveal, StaggerContainer, StaggerItem } from "~/components/animations";
import { StatsSection, TestimonialsSection, FAQSection, CTASection } from "~/components/sections";
import {
  VideoHero,
  CountdownTimer,
  StickyHeader,
  FloatingCTA,
  FloatingCTADesktop,
  LogoMarquee,
  TestimonialWall,
  SalaryRevealGrid,
  SocialProofBar,
  InstructorSection,
  BonusStack,
  // GuaranteeSection, // temporarily disabled
} from "~/components/vsl";

// Loader fetches cohorts and landing page content from the API
export async function loader() {
  const [cohortsResponse, content] = await Promise.all([
    api.getCohorts(),
    api.getLandingPageContent(),
  ]);
  return { cohorts: cohortsResponse.cohorts, content };
}

export function meta() {
  const title = "AlgoQuest - From Zero to ₹50 LPA in 6 Months";
  const description =
    "Join our cohort programs to master AI Engineering, System Design, and AI Development. 500+ placements at Google, Amazon, Microsoft.";
  const image = "/android-chrome-512x512.png";

  return [
    { title },
    { name: "description", content: description },
    // Open Graph
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: image },
    // Twitter
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
  ];
}

export default function Home() {
  const { cohorts, content } = useLoaderData<typeof loader>();

  // Extract content with fallbacks
  const hero = content.hero;
  const countdown = content.countdown;
  const companies = content.companies;
  const instructors = content.instructors;
  const testimonials = content.testimonials;
  const salaryReveals = content.salaryReveals;
  const bonuses = content.bonuses;
  const faqs = content.faqs;
  // const guarantee = content.guarantee; // temporarily disabled
  const stats = content.stats;

  // Parse enrollment deadline from ISO string
  const enrollmentDeadline = countdown?.enrollmentDeadline
    ? new Date(countdown.enrollmentDeadline)
    : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header - appears after scrolling */}
      <StickyHeader
        countdownDate={enrollmentDeadline}
        urgencyText="Limited Seats"
      />

      {/* Floating CTA for mobile */}
      <FloatingCTA
        ctaText="Explore Cohorts"
        ctaHref="#cohorts"
        price="₹35,400"
        originalPrice="₹60,000"
      />

      {/* Floating CTA for desktop */}
      <FloatingCTADesktop
        ctaText="Explore Cohorts"
        ctaHref="#cohorts"
      />

      {/* VSL Hero Section */}
      {hero && (
        <VideoHero
          headline={hero.headline}
          subheadline={hero.subheadline}
          ctaText={hero.ctaText}
          ctaHref={hero.ctaHref}
          videoUrl={hero.videoUrl}
          urgencyText={hero.urgencyText}
          stats={hero.stats}
        />
      )}

      {/* Logo Marquee - Credibility Bar */}
      <LogoMarquee logos={companies} title="Our alumni work at top companies" />

      {/* Social Proof Bar - Live Stats */}
      <SocialProofBar stats={stats} />

      {/* Countdown Timer Section */}
      <Section variant="default" padding="md">
        <Container size="md">
          <ScrollReveal>
            <div className="text-center mb-8">
              <Badge variant="primary" size="md" className="mb-4">
                Limited Time Offer
              </Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                {countdown?.cohortName ?? "Cohort"} Enrollment Closes In
              </h2>
              <p className="text-muted">
                Starts {countdown?.cohortStartDate ?? "February 1st, 2026"} •{" "}
                <span className="text-primary font-bold">Limited Seats</span>{" "}
                Available
              </p>
            </div>
            <CountdownTimer
              targetDate={enrollmentDeadline}
              variant="default"
            />
          </ScrollReveal>
        </Container>
      </Section>

      {/* Stats Section */}
      <StatsSection />

      {/* Problem/Agitation Section */}
      <Section variant="muted" padding="lg">
        <Container>
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Sound Familiar?
              </h2>
              <p className="text-muted max-w-2xl mx-auto">
                Most developers stay stuck because they lack a clear path, mentorship, and
                real-world projects.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: <Frown className="w-8 h-8" />,
                title: "Stuck in tutorial hell",
                description: "Watching 100+ hours but can't build anything real",
              },
              {
                icon: <XCircle className="w-8 h-8" />,
                title: "Rejected in interviews",
                description: "Applied to 50+ companies, rejected from all",
              },
              {
                icon: <RefreshCw className="w-8 h-8" />,
                title: "Building CRUD apps",
                description: "While others build systems serving millions",
              },
              {
                icon: <Compass className="w-8 h-8" />,
                title: "No mentor or guidance",
                description: "Learning alone without feedback or direction",
              },
            ].map((item, index) => (
              <StaggerItem key={index}>
                <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-2xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-muted">{item.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </Section>

      {/* Transformation Section */}
      <Section variant="default" padding="lg">
        <Container>
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="success" size="md" className="mb-4">
                The Transformation
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                Where You'll Be After 12 Weeks
              </h2>
            </div>
          </ScrollReveal>

          <div className="max-w-4xl mx-auto">
            <StaggerContainer className="space-y-4">
              {[
                { before: "Watching tutorials", after: "Building production systems" },
                { before: "Applying to 100 jobs", after: "Getting referrals from alumni" },
                { before: "₹6 LPA salary", after: "₹25+ LPA salary" },
                { before: "Imposter syndrome", after: "Confident engineer" },
              ].map((item, index) => (
                <StaggerItem key={index}>
                  <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                    <div className="flex-1 text-right">
                      <span className="text-muted line-through">{item.before}</span>
                    </div>
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <ArrowRight className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <span className="text-foreground font-semibold">{item.after}</span>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </Container>
      </Section>

      {/* Features Section */}
      <Section id="features" variant="muted" padding="lg">
        <Container>
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why 5,000+ Engineers Choose Us
              </h2>
              <p className="text-muted max-w-2xl mx-auto">
                Our cohort-based programs are designed to maximize your learning and career
                outcomes.
              </p>
            </div>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StaggerItem>
              <FeatureCard
                icon={<BookOpen className="w-8 h-8" />}
                title="Expert Curriculum"
                description="Industry-relevant content designed by engineers from Google, Amazon, Microsoft"
              />
            </StaggerItem>
            <StaggerItem>
              <FeatureCard
                icon={<Users className="w-8 h-8" />}
                title="Peer Learning"
                description="Learn alongside 70+ motivated peers and build your professional network"
              />
            </StaggerItem>
            <StaggerItem>
              <FeatureCard
                icon={<Award className="w-8 h-8" />}
                title="1:1 Mentorship"
                description="Get personalized guidance from industry mentors throughout your journey"
              />
            </StaggerItem>
            <StaggerItem>
              <FeatureCard
                icon={<Rocket className="w-8 h-8" />}
                title="Job Referrals"
                description="Direct referrals to 50+ hiring partners including FAANG companies"
              />
            </StaggerItem>
          </StaggerContainer>
        </Container>
      </Section>

      {/* Mentors Section - All Platform Mentors */}
      {instructors.length > 0 && (
        <InstructorSection
          instructors={instructors}
          title="Meet Our Mentors"
          subtitle="Learn from industry veterans who have built systems at the world's top companies"
        />
      )}

      {/* Cohorts Section */}
      <Section id="cohorts" variant="default" padding="lg">
        <Container>
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Choose Your Path</h2>
              <p className="text-muted max-w-2xl mx-auto">
                Select the program that aligns with your career goals and start your
                transformation journey.
              </p>
            </div>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
            {cohorts.map((cohort) => {
              // Find the most popular cohort by enrolled count
              const maxEnrolled = Math.max(...cohorts.map((c) => c.enrolledCount));
              const isPopular = cohort.enrolledCount === maxEnrolled;
              return (
                <StaggerItem key={cohort.id}>
                  <CohortCard cohort={cohort} isPopular={isPopular} />
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </Section>

      {/* Salary Transformations - Interactive Reveal */}
      {salaryReveals.length > 0 && (
        <SalaryRevealGrid
          reveals={salaryReveals}
          title="Real Salary Transformations"
        />
      )}

      {/* Testimonials Wall */}
      {testimonials.length > 0 && (
        <TestimonialWall
          testimonials={testimonials}
          title="Success Stories From Our Alumni"
          subtitle="Join thousands who transformed their careers with our cohort programs"
          showFilters={true}
        />
      )}

      {/* Bonus Stack */}
      {bonuses.length > 0 && (
        <BonusStack
          bonuses={bonuses.map((b, i) => {
            // Map icon names to actual components
            const iconMap: { [key: string]: React.ReactNode } = {
              FileText: <FileText key={i} className="w-6 h-6" />,
              Video: <Video key={i} className="w-6 h-6" />,
              Users: <Users key={i} className="w-6 h-6" />,
              MessageCircle: <MessageCircle key={i} className="w-6 h-6" />,
              Gift: <Gift key={i} className="w-6 h-6" />,
            };
            return {
              ...b,
              icon: iconMap[b.iconName] || <Gift key={i} className="w-6 h-6" />,
            };
          })}
          title="Exclusive Bonuses"
          subtitle="Get instant access to these bonuses when you enroll today"
        />
      )}

      {/* Guarantee Section - temporarily disabled */}
      {/* <GuaranteeSection
        guaranteeDays={guarantee?.days ?? 7}
        title="100% Risk-Free Guarantee"
        ctaText="Explore Cohorts"
        ctaHref="#cohorts"
      /> */}

      {/* FAQ Section */}
      <div id="faq">
        <FAQSection faqs={faqs} />
      </div>

      {/* Final CTA Section */}
      <CTASection
        title="Your Future Self Will Thank You"
        description={`Join ${stats?.totalEnrolled?.toLocaleString() ?? "5,000"}+ engineers who transformed their careers. ${countdown?.cohortName ?? "Next cohort"} starts ${countdown?.cohortStartDate ?? "February 1st"}.`}
        buttonText="Explore Cohorts"
        href="#cohorts"
      />

      {/* Footer */}
      <footer className="bg-surface-1 border-t border-border py-12 pb-24 md:pb-12">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-2xl font-bold gradient-text mb-4 md:mb-0">AlgoQuest</div>
            <p className="text-sm text-muted">2025 AlgoQuest. All rights reserved.</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card hover className="text-center h-full">
      <CardContent className="pt-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-2xl mb-4">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
        <p className="text-muted">{description}</p>
      </CardContent>
    </Card>
  );
}

function CohortCard({ cohort, isPopular = false }: { cohort: Cohort; isPopular?: boolean }) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="group relative h-full">
      {/* Popular badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <div className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg shadow-primary/30">
            <Star className="w-3.5 h-3.5 fill-current" />
            Most Popular
          </div>
        </div>
      )}

      <div className={`bg-card border rounded-2xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1 ${isPopular ? "border-primary/50 shadow-lg shadow-primary/10" : "border-border"}`}>
        {/* Image header */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={cohort.image}
            alt={cohort.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Subtle gradient overlay for better badge visibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

          {/* Duration badge */}
          <div className="absolute top-3 left-3">
            <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-medium">
              <Clock className="w-3.5 h-3.5" />
              {cohort.duration}
            </div>
          </div>

          {/* Level badge */}
          <div className="absolute top-3 right-3">
            <div className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm ${
              cohort.level === "Beginner"
                ? "bg-green-500/80 text-white"
                : cohort.level === "Intermediate"
                ? "bg-yellow-500/80 text-black"
                : "bg-red-500/80 text-white"
            }`}>
              {cohort.level}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          {/* Title and enrolled count */}
          <div className="mb-3">
            <h3 className="text-xl font-bold text-foreground mb-1">{cohort.name}</h3>
            <div className="flex items-center gap-1.5 text-sm text-muted">
              <Users className="w-4 h-4" />
              <span>{cohort.enrolledCount.toLocaleString()}+ enrolled</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted text-sm mb-4 line-clamp-2">{cohort.description}</p>

          {/* Features */}
          <ul className="space-y-2 mb-6 flex-1">
            {cohort.features.slice(0, 3).map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-muted">
                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>

          {/* Price and CTA */}
          <div className="pt-4 border-t border-border">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">{formatPrice(cohort.price)}</span>
                  <span className="text-sm text-muted line-through">{formatPrice(cohort.originalPrice)}</span>
                </div>
                <p className="text-xs text-muted">Starts {cohort.startDate}</p>
              </div>
              <div className="flex items-center gap-1 bg-success/10 text-success px-2 py-1 rounded-full text-xs font-medium">
                <TrendingUp className="w-3 h-3" />
                {Math.round((1 - cohort.price / cohort.originalPrice) * 100)}% off
              </div>
            </div>
            <Link to={`/cohort/${cohort.slug}`}>
              <Button variant="primary" className="w-full group/btn">
                View Details
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

