import { useState, useEffect } from "react";
import { Link, useLoaderData } from "react-router";
import { api, type Cohort, type PricingPlan, type Enrollment, type Instructor, type Testimonial, type FAQ, type PainPoint, type Transformation } from "~/lib/api";
import { useAuth } from "~/lib/auth";
import { AuthModal, UserMenu } from "~/components/auth";
import { ArrowLeft, Check, X, Loader2, CheckCircle, XCircle, Clock, Users, Calendar, TrendingUp, Star, Play } from "lucide-react";
import { Container, Section, Button, Badge } from "~/components/ui";
import { ScrollReveal, StaggerContainer, StaggerItem } from "~/components/animations";
import { InstructorSection } from "~/components/vsl/InstructorSection";
import { TestimonialWall } from "~/components/vsl/TestimonialWall";
import { FloatingCTA, FloatingCTADesktop } from "~/components/vsl/FloatingCTA";
import { FAQSection } from "~/components/sections/FAQSection";
import { ProblemSection } from "~/components/sections/ProblemSection";
import { TransformationSection } from "~/components/sections/TransformationSection";
import { cn } from "~/lib/utils";

// Mock mentors data per cohort (will be moved to backend later)
const MOCK_MENTORS: Record<string, Instructor[]> = {
  "ai-engineering": [
    {
      name: "Nipun Mittal",
      role: "Staff ML Engineer @ Google",
      bio: "10+ years building ML systems at scale. Led teams at Google Brain working on LLMs and recommendation systems. Stanford CS PhD.",
      image: "/mentors/nipun.png",
      achievementBadges: [
        { icon: "Trophy", text: "Google L7" },
        { icon: "Star", text: "50+ Papers" },
      ],
      experienceLogos: [
        { name: "Google", url: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png" },
        { name: "Meta", url: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" },
      ],
      linkedinUrl: "https://linkedin.com/in/nipunmittal",
    },
    {
      name: "Swapnil Agarwal",
      role: "Principal Engineer @ OpenAI",
      bio: "Former Stripe & Uber. Expert in distributed systems and AI infrastructure. Built systems handling 1M+ requests/second.",
      image: "/mentors/swapnil.png",
      achievementBadges: [
        { icon: "Code", text: "Systems Expert" },
        { icon: "Briefcase", text: "3 Startups" },
      ],
      experienceLogos: [
        { name: "OpenAI", url: "https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg" },
        { name: "Stripe", url: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" },
      ],
      linkedinUrl: "https://linkedin.com/in/swapnilagarwal",
    },
  ],
  "system-design": [
    {
      name: "Manas Gupta",
      role: "Principal Architect @ Amazon",
      bio: "Designed AWS services used by millions. 15+ years experience in distributed systems. Author of 'Scalable Systems Design'.",
      image: "/mentors/manas.png",
      achievementBadges: [
        { icon: "Trophy", text: "AWS Hero" },
        { icon: "GraduationCap", text: "Author" },
      ],
      experienceLogos: [
        { name: "Amazon", url: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
        { name: "Netflix", url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
      ],
      linkedinUrl: "https://linkedin.com/in/manasgupta",
    },
    {
      name: "Kushagra Singh",
      role: "Staff Engineer @ Netflix",
      bio: "Led the video streaming infrastructure team. Expert in microservices, Kubernetes, and high-availability systems.",
      image: "/mentors/kushagra.png",
      achievementBadges: [
        { icon: "Star", text: "Netflix Top 1%" },
        { icon: "Code", text: "Open Source" },
      ],
      experienceLogos: [
        { name: "Netflix", url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
        { name: "Google", url: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png" },
      ],
      linkedinUrl: "https://linkedin.com/in/kushagras",
    },
  ],
};

// Mock testimonials data per cohort
const MOCK_TESTIMONIALS: Record<string, Testimonial[]> = {
  "ai-engineering": [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "ML Engineer",
      company: "Google",
      previousRole: "SDE at TCS",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      content: "This cohort completely transformed my career. I went from writing CRUD apps to building production ML systems. The mentorship from FAANG engineers was invaluable.",
      rating: 5,
      salaryBefore: "₹8 LPA",
      salaryAfter: "₹42 LPA",
      featured: true,
      type: "salary",
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "AI Research Engineer",
      company: "Microsoft",
      previousRole: "Fresher",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      content: "As a fresher, I was struggling to break into AI. The structured curriculum and hands-on projects helped me land my dream job at Microsoft within 3 months of completing the cohort.",
      rating: 5,
      salaryBefore: "₹0",
      salaryAfter: "₹28 LPA",
      featured: true,
      type: "text",
    },
    {
      id: 3,
      name: "Arjun Reddy",
      role: "Senior ML Engineer",
      company: "Amazon",
      previousRole: "SDE 2 at Flipkart",
      image: "https://randomuser.me/api/portraits/men/67.jpg",
      content: "The deep dive into LLMs and transformers was exactly what I needed to level up. Now I'm leading the ML team at Amazon.",
      rating: 5,
      salaryBefore: "₹24 LPA",
      salaryAfter: "₹58 LPA",
      featured: true,
      type: "salary",
    },
  ],
  "system-design": [
    {
      id: 4,
      name: "Vikram Singh",
      role: "Principal Engineer",
      company: "Uber",
      previousRole: "SDE at Infosys",
      image: "https://randomuser.me/api/portraits/men/52.jpg",
      content: "The system design cohort taught me how to think at scale. I learned to design systems handling millions of users, which helped me crack Uber's principal engineer interview.",
      rating: 5,
      salaryBefore: "₹12 LPA",
      salaryAfter: "₹72 LPA",
      featured: true,
      type: "salary",
    },
    {
      id: 5,
      name: "Ananya Krishnan",
      role: "Staff Engineer",
      company: "Stripe",
      previousRole: "SDE 1 at Paytm",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      content: "Understanding distributed systems and database design at this depth changed everything. The real-world case studies from Netflix, Uber, and Google were eye-opening.",
      rating: 5,
      salaryBefore: "₹18 LPA",
      salaryAfter: "₹65 LPA",
      featured: true,
      type: "salary",
    },
    {
      id: 6,
      name: "Karthik Menon",
      role: "Engineering Manager",
      company: "Meta",
      previousRole: "Senior SDE at Walmart",
      image: "https://randomuser.me/api/portraits/men/75.jpg",
      content: "This cohort didn't just teach system design - it taught me how to communicate designs effectively in interviews. That's what got me to Meta.",
      rating: 5,
      featured: true,
      type: "text",
    },
  ],
};

// Default mentors for cohorts without specific data
const DEFAULT_MENTORS: Instructor[] = [
  {
    name: "Nipun Mittal",
    role: "Staff ML Engineer @ Google",
    bio: "10+ years building ML systems at scale. Led teams at Google Brain working on LLMs and recommendation systems.",
    image: "/mentors/nipun.png",
    achievementBadges: [
      { icon: "Trophy", text: "Google L7" },
      { icon: "Star", text: "50+ Papers" },
    ],
    experienceLogos: [
      { name: "Google", url: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png" },
    ],
    linkedinUrl: "https://linkedin.com/in/nipunmittal",
  },
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 100,
    name: "Alumni",
    role: "Software Engineer",
    company: "FAANG",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    content: "This program transformed my career. The mentorship and curriculum are world-class.",
    rating: 5,
    featured: true,
    type: "text",
  },
];

// Mock FAQs per cohort
const MOCK_FAQS: Record<string, FAQ[]> = {
  "ai-engineering": [
    {
      question: "Do I need ML/AI experience to join this cohort?",
      answer: "Basic programming knowledge in Python is required. You don't need prior ML experience - we start from fundamentals and progressively build up to advanced topics like LLMs and transformers.",
    },
    {
      question: "What projects will I build during the cohort?",
      answer: "You'll build 5+ production-ready projects including a RAG-based chatbot, a fine-tuned LLM, an ML pipeline with MLOps, a recommendation system, and a capstone project of your choice.",
    },
    {
      question: "How much time do I need to commit weekly?",
      answer: "Plan for 12-15 hours per week. This includes 4 hours of live sessions, 6-8 hours of self-study and coding, and 2-3 hours for assignments and projects.",
    },
    {
      question: "Will I get help with job placements?",
      answer: "Yes! We provide resume reviews, mock interviews with FAANG engineers, and direct referrals to our 50+ hiring partners. Our alumni have a 92% placement rate within 3 months.",
    },
    {
      question: "What if I fall behind or miss a session?",
      answer: "All sessions are recorded. You also get access to TAs for doubt resolution and can schedule 1-on-1 catchup sessions with mentors if needed.",
    },
    {
      question: "Is there a refund policy?",
      answer: "Yes, we offer a 7-day full refund guarantee. If you're not satisfied within the first week, you get 100% of your money back, no questions asked.",
    },
  ],
  "system-design": [
    {
      question: "What experience level is this cohort designed for?",
      answer: "This cohort is ideal for engineers with 2+ years of experience who want to level up their system design skills. You should be comfortable with at least one programming language and basic distributed systems concepts.",
    },
    {
      question: "What systems will we design during the cohort?",
      answer: "You'll design 10+ real-world systems including URL shortener, Twitter feed, Netflix streaming, Uber ride matching, distributed cache, and payment systems like Stripe.",
    },
    {
      question: "How is this different from free YouTube content?",
      answer: "Unlike passive video watching, you'll get hands-on design sessions with feedback from engineers who've built these systems at scale. You'll also practice with mock interviews and get detailed reviews.",
    },
    {
      question: "Will this help me crack FAANG interviews?",
      answer: "Absolutely. System design is 30-40% of senior engineer interviews. Our alumni have cracked system design rounds at Google, Meta, Amazon, and other top companies with an 85% success rate.",
    },
    {
      question: "How much time commitment is required?",
      answer: "Expect to invest 10-12 hours weekly - 3 hours of live sessions, 5-6 hours studying architectures, and 2-3 hours on design exercises and assignments.",
    },
    {
      question: "Do I get lifetime access to the content?",
      answer: "Yes, you get lifetime access to all recordings, design templates, architecture diagrams, and our system design handbook that gets updated regularly.",
    },
  ],
};

const DEFAULT_FAQS: FAQ[] = [
  {
    question: "What is the time commitment required?",
    answer: "Our cohort programs require approximately 10-15 hours per week. This includes live sessions, self-paced learning, and project work.",
  },
  {
    question: "Is there a refund policy?",
    answer: "Yes, we offer a 7-day no-questions-asked refund policy. If you're not satisfied within the first week, you can request a full refund.",
  },
  {
    question: "What kind of support do I get?",
    answer: "You'll have access to industry mentors, teaching assistants, and a peer community. We offer 1-on-1 mentorship sessions, code reviews, and career guidance.",
  },
  {
    question: "Will I get a certificate?",
    answer: "Yes, you'll receive a verified certificate upon successful completion of the cohort that you can share on LinkedIn and with employers.",
  },
];

// Mock pain points per cohort
const MOCK_PAIN_POINTS: Record<string, PainPoint[]> = {
  "ai-engineering": [
    {
      iconName: "Frown",
      title: "Drowning in ML theory",
      description: "Reading papers and watching lectures but can't build real AI systems",
    },
    {
      iconName: "XCircle",
      title: "LLM knowledge gap",
      description: "ChatGPT changed everything but you're still learning outdated ML",
    },
    {
      iconName: "RefreshCw",
      title: "Toy projects only",
      description: "Your portfolio has MNIST and Titanic, not production ML systems",
    },
    {
      iconName: "Compass",
      title: "No clear AI career path",
      description: "ML Engineer? AI Engineer? Data Scientist? Confused about direction",
    },
  ],
  "system-design": [
    {
      iconName: "Frown",
      title: "Failing system design rounds",
      description: "Technical skills are strong but can't design scalable systems",
    },
    {
      iconName: "XCircle",
      title: "No large-scale experience",
      description: "Your apps handle 100 users, interviewers ask about 100 million",
    },
    {
      iconName: "RefreshCw",
      title: "Memorizing not understanding",
      description: "You've read the blog posts but can't adapt designs on the fly",
    },
    {
      iconName: "Compass",
      title: "Stuck at mid-level",
      description: "System design is the barrier between SDE2 and senior/staff roles",
    },
  ],
};

const DEFAULT_PAIN_POINTS: PainPoint[] = [
  {
    iconName: "Frown",
    title: "Stuck in tutorial hell",
    description: "Watching 100+ hours but can't build anything real",
  },
  {
    iconName: "XCircle",
    title: "Rejected in interviews",
    description: "Applied to 50+ companies, rejected from all",
  },
  {
    iconName: "RefreshCw",
    title: "Building CRUD apps",
    description: "While others build systems serving millions",
  },
  {
    iconName: "Compass",
    title: "No mentor or guidance",
    description: "Learning alone without feedback or direction",
  },
];

// Mock transformations per cohort
const MOCK_TRANSFORMATIONS: Record<string, Transformation[]> = {
  "ai-engineering": [
    { before: "Reading ML papers confused", after: "Building production AI systems" },
    { before: "Using ChatGPT as a user", after: "Fine-tuning and deploying LLMs" },
    { before: "MNIST and toy datasets", after: "ML pipelines handling real data" },
    { before: "₹8-15 LPA salary", after: "₹30-50+ LPA at top companies" },
    { before: "Imposter syndrome in AI", after: "Confident AI Engineer" },
  ],
  "system-design": [
    { before: "Failing design interviews", after: "Cracking FAANG system design rounds" },
    { before: "Apps for 100 users", after: "Designing for 100M+ users" },
    { before: "Monolithic thinking", after: "Distributed systems expert" },
    { before: "Stuck at SDE2 level", after: "Senior/Staff engineer roles" },
    { before: "₹15-25 LPA ceiling", after: "₹50-80+ LPA offers" },
  ],
};

const DEFAULT_TRANSFORMATIONS: Transformation[] = [
  { before: "Watching tutorials", after: "Building production systems" },
  { before: "Applying to 100 jobs", after: "Getting referrals from alumni" },
  { before: "₹6-12 LPA salary", after: "₹25-50+ LPA salary" },
  { before: "Imposter syndrome", after: "Confident engineer" },
];

export function meta({ data }: { data: { cohort: Cohort } | undefined }) {
  const cohort = data?.cohort;
  return [
    { title: cohort ? `${cohort.name} - AlgoElevate` : "Cohort - AlgoElevate" },
    { name: "description", content: cohort?.description || "Join our cohort program" },
  ];
}

// Fetch cohort details and cohort-specific pricing plans from API
export async function loader({ params }: { params: { slug: string } }) {
  try {
    const { cohort, pricingPlans } = await api.getCohortBySlug(params.slug);
    return { cohort, pricingPlans };
  } catch (error) {
    throw new Response("Cohort not found", { status: 404 });
  }
}

export default function CohortPage() {
  const { cohort, pricingPlans } = useLoaderData<typeof loader>();
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState(pricingPlans[0].id);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingEnroll, setPendingEnroll] = useState(false);
  const [showHeaderCTA, setShowHeaderCTA] = useState(false);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [isCheckingEnrollment, setIsCheckingEnrollment] = useState(false);

  const selectedPlanData = pricingPlans.find(p => p.id === selectedPlan)!;
  const isEnrolled = !!enrollment;

  // Get cohort-specific content (from API or mock data)
  const mentors = cohort?.mentors || MOCK_MENTORS[cohort?.slug] || DEFAULT_MENTORS;
  const testimonials = cohort?.testimonials || MOCK_TESTIMONIALS[cohort?.slug] || DEFAULT_TESTIMONIALS;
  const faqs = cohort?.faqs || MOCK_FAQS[cohort?.slug] || DEFAULT_FAQS;
  const painPoints = cohort?.painPoints || MOCK_PAIN_POINTS[cohort?.slug] || DEFAULT_PAIN_POINTS;
  const transformations = cohort?.transformations || MOCK_TRANSFORMATIONS[cohort?.slug] || DEFAULT_TRANSFORMATIONS;

  // Check enrollment status when authenticated
  useEffect(() => {
    const checkEnrollment = async () => {
      if (!cohort) return;

      setIsCheckingEnrollment(true);
      try {
        const result = await api.checkEnrollment(cohort.id);
        if (result.enrolled && result.enrollment) {
          setEnrollment(result.enrollment);
        } else {
          setEnrollment(null);
        }
      } catch (error) {
        console.error("Failed to check enrollment:", error);
        setEnrollment(null);
      } finally {
        setIsCheckingEnrollment(false);
      }
    };

    // Check enrollment when auth state changes or on mount
    if (!authLoading) {
      checkEnrollment();
    }
  }, [cohort, isAuthenticated, authLoading]);

  // Show CTA in header after scrolling past hero
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = 600; // Approximate hero height
      setShowHeaderCTA(window.scrollY > heroHeight);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle enroll click - always show payment modal first (breakdown view)
  const handleEnrollClick = () => {
    setShowPaymentModal(true);
  };

  // Handle auth requirement from payment modal
  const handleAuthRequired = () => {
    setPendingEnroll(true);
    setShowAuthModal(true);
  };

  // After successful auth, if user was in payment flow, keep modal open
  useEffect(() => {
    if (isAuthenticated && pendingEnroll) {
      setPendingEnroll(false);
      // Payment modal stays open, user can now proceed
    }
  }, [isAuthenticated, pendingEnroll]);

  if (!cohort) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Cohort Not Found</h1>
          <Link to="/" className="text-primary hover:underline">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Floating CTAs - only show when not enrolled */}
      {!isEnrolled && (
        <>
          <FloatingCTA
            ctaText="View Pricing"
            ctaHref="#pricing"
          />
          <FloatingCTADesktop
            ctaText="View Pricing"
            ctaHref="#pricing"
          />
        </>
      )}

      {/* Header */}
      <header className="bg-surface-1/95 backdrop-blur-sm border-b border-border sticky top-0 z-40">
        <Container>
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 text-muted hover:text-foreground transition">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Back to Cohorts</span>
            </Link>
            <Link to="/">
              <img src="/AlgoU_yc_white.png" alt="AlgoElevate" className="h-8 sm:h-10" />
            </Link>
            {/* Right side: Auth + CTA */}
            <div className="flex items-center gap-3">
              {/* Dashboard button - only shows for enrolled users after scrolling */}
              {isEnrolled && (
                <div className={cn(
                  "transition-all duration-300",
                  showHeaderCTA ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4 pointer-events-none"
                )}>
                  <Link to="/dashboard">
                    <Button size="sm" variant="outline" className="whitespace-nowrap">
                      Dashboard
                    </Button>
                  </Link>
                </div>
              )}
              {/* Auth UI */}
              {!authLoading && (
                isAuthenticated ? (
                  <UserMenu />
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAuthModal(true)}
                    className="gap-1.5"
                  >
                    <span className="hidden sm:inline">Sign In</span>
                    <span className="sm:hidden">Login</span>
                  </Button>
                )
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[500px] lg:min-h-[600px] flex items-center overflow-hidden pt-16">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={cohort.image}
            alt={cohort.name}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlays */}
          <div className={`absolute inset-0 bg-gradient-to-r ${cohort.color} opacity-90`} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
        </div>

        <Container className="relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl text-white">
              {/* Metadata badges */}
              <div className="flex flex-wrap gap-3 mb-6">
                {isEnrolled && (
                  <div className="flex items-center gap-2 bg-green-500 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                    <CheckCircle className="w-4 h-4" />
                    Enrolled
                  </div>
                )}
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                  <Clock className="w-4 h-4" />
                  {cohort.duration}
                </div>
                <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm ${
                  cohort.level === "Beginner"
                    ? "bg-green-500/80"
                    : cohort.level === "Intermediate"
                    ? "bg-yellow-500/80 text-black"
                    : "bg-purple-500/80"
                }`}>
                  <Star className="w-4 h-4" />
                  {cohort.level}
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                  <Users className="w-4 h-4" />
                  {cohort.enrolledCount.toLocaleString()}+ enrolled
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
                  <Calendar className="w-4 h-4" />
                  Starts {cohort.startDate}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                {cohort.name}
              </h1>

              {/* Description */}
              <p className="text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
                {cohort.longDescription}
              </p>

              {/* CTA and Price */}
              <div className="flex flex-wrap items-center gap-6">
                {isEnrolled ? (
                  <>
                    <Link to="/dashboard">
                      <Button
                        size="lg"
                        className="bg-white text-gray-900 hover:bg-white/90 shadow-xl shadow-black/20"
                      >
                        Go to Dashboard
                      </Button>
                    </Link>
                    <div className="text-white">
                      <p className="text-sm text-white/80">
                        Enrolled on {new Date(enrollment!.enrolledAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <Button
                      onClick={handleEnrollClick}
                      size="lg"
                      className="bg-white text-gray-900 hover:bg-white/90 shadow-xl shadow-black/20"
                    >
                      Enroll Now
                    </Button>
                    <div className="text-white">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl font-bold">₹{cohort.price.toLocaleString()}</span>
                        <div className="flex flex-col">
                          <span className="text-xs text-white/50">Regular price</span>
                          <span className="text-lg text-white/70 line-through">₹{cohort.originalPrice.toLocaleString()}</span>
                        </div>
                        <span className="flex items-center gap-1 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                          <TrendingUp className="w-3 h-3" />
                          {Math.round((1 - cohort.price / cohort.originalPrice) * 100)}% off
                        </span>
                      </div>
                      <p className="text-sm text-white/70 mt-1">Early bird pricing • Ends {cohort.startDate}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </ScrollReveal>
        </Container>

        {/* Scroll indicator - bounces 3 times then stops */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          style={{ animation: 'bounce 1s ease-in-out 3' }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full" />
          </div>
        </div>
      </section>

      {/* Problem/Pain Points Section */}
      {painPoints.length > 0 && (
        <ProblemSection
          painPoints={painPoints}
          title="Sound Familiar?"
          subtitle={`These are the challenges that hold back most ${cohort.name.toLowerCase().includes('ai') ? 'AI engineers' : 'engineers'}. Our cohort is designed to solve each one.`}
        />
      )}

      {/* Transformation Section */}
      {transformations.length > 0 && (
        <TransformationSection
          transformations={transformations}
          title="The Transformation"
          duration={cohort.duration}
        />
      )}

      {/* Mentors Section */}
      {mentors.length > 0 && (
        <InstructorSection
          instructors={mentors}
          title={`Meet Your ${cohort.name} Mentors`}
          subtitle="Learn directly from engineers who've built systems at the world's top companies"
        />
      )}

      {/* Curriculum Section */}
      <Section variant="muted" padding="lg">
        <Container>
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="default" size="md" className="mb-4">Curriculum</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">What You'll Learn</h2>
              <p className="text-muted max-w-2xl mx-auto">
                A structured learning path designed to take you from fundamentals to advanced concepts.
              </p>
            </div>
          </ScrollReveal>

          {/* Linear timeline curriculum */}
          <div className="max-w-3xl mx-auto">
            <StaggerContainer className="relative">
              {/* Vertical timeline line */}
              <div className="absolute left-5 md:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />

              {cohort.curriculum.map((module, index) => (
                <StaggerItem key={index}>
                  <div className="relative flex gap-4 md:gap-6 mb-8 last:mb-0 pl-2">
                    {/* Module number on timeline */}
                    <div className="relative z-10 flex-shrink-0">
                      <div className={`w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br ${cohort.color} rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base shadow-lg ring-4 ring-background`}>
                        {index + 1}
                      </div>
                    </div>

                    {/* Content card */}
                    <div className="flex-1 pb-2">
                      <div className="bg-card border border-border rounded-2xl p-5 md:p-6 hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                        <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">{module.title}</h3>
                        <ul className="space-y-3">
                          {module.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="flex items-center gap-3 text-muted">
                              <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                <Play className="w-3 h-3 text-primary" />
                              </div>
                              <span className="text-sm md:text-base">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </Container>
      </Section>

      {/* Features Grid */}
      <Section variant="default" padding="lg">
        <Container>
          <ScrollReveal>
            <div className="text-center mb-12">
              <Badge variant="primary" size="md" className="mb-4">What's Included</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Everything You Need to Succeed</h2>
              <p className="text-muted max-w-2xl mx-auto">
                Get access to comprehensive resources, expert guidance, and a supportive community.
              </p>
            </div>
          </ScrollReveal>
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cohort.features.map((feature, index) => (
              <StaggerItem key={index}>
                <div className="group flex items-start gap-4 p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Check className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-lg text-foreground font-medium pt-2">{feature}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </Section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <TestimonialWall
          testimonials={testimonials}
          title={`${cohort.name} Success Stories`}
          subtitle="See how our alumni transformed their careers after completing this cohort"
          showFilters={false}
        />
      )}

      {/* Pricing Section */}
      <Section id="pricing" variant="default" padding="lg">
        <Container>
          {isEnrolled ? (
            /* Enrolled State */
            <ScrollReveal>
              <div className="max-w-2xl mx-auto">
                <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 rounded-2xl p-8 text-center">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-green-500/30">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold mb-2 text-foreground">You're Enrolled!</h2>
                  <p className="text-muted mb-6">
                    You have full access to this cohort. Start learning and build your skills.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
                    <Link to="/dashboard">
                      <Button size="lg" className="gap-2">
                        Go to Dashboard
                        <ArrowLeft className="w-4 h-4 rotate-180" />
                      </Button>
                    </Link>
                  </div>
                  <div className="pt-6 border-t border-green-500/20">
                    <p className="text-sm text-muted">
                      Enrolled on {new Date(enrollment!.enrolledAt).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ) : (
            /* Not Enrolled - Show Pricing */
            <>
              <ScrollReveal>
                <div className="text-center mb-12">
                  <Badge variant="warning" size="md" className="mb-4">Pricing</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Invest in Your Future</h2>
                  <p className="text-muted max-w-2xl mx-auto">
                    Choose a payment option that works best for you. All plans include full access to the cohort program.
                  </p>
                </div>
              </ScrollReveal>
              <StaggerContainer className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto pt-4">
                {pricingPlans.map((plan) => (
                  <StaggerItem key={plan.id}>
                    <PricingCard
                      plan={plan}
                      isSelected={selectedPlan === plan.id}
                      onSelect={() => setSelectedPlan(plan.id)}
                    />
                  </StaggerItem>
                ))}
              </StaggerContainer>

              {/* Enroll CTA */}
              <div className="text-center mt-10">
                <Button onClick={handleEnrollClick} size="lg" glow className="px-12">
                  Enroll Now - ₹{selectedPlanData.total.toLocaleString()}
                </Button>
                <p className="text-muted text-sm mt-3">
                  {selectedPlanData.name} • {selectedPlanData.description}
                </p>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap justify-center gap-8 mt-12 pt-12 border-t border-border">
                <div className="flex items-center gap-2 text-muted">
                  <Check className="w-5 h-5 text-success" />
                  <span>7-day money-back guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <Check className="w-5 h-5 text-success" />
                  <span>Secure payment via Razorpay</span>
                </div>
                <div className="flex items-center gap-2 text-muted">
                  <Check className="w-5 h-5 text-success" />
                  <span>Instant access after payment</span>
                </div>
              </div>
            </>
          )}
        </Container>
      </Section>

      {/* FAQ Section */}
      {faqs.length > 0 && (
        <FAQSection faqs={faqs} />
      )}

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className={`absolute inset-0 bg-gradient-to-br ${cohort.color}`} />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />
        </div>

        <Container size="md" className="relative z-10">
          <ScrollReveal>
            <div className="text-center text-white">
              {isEnrolled ? (
                <>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Continue Your Learning Journey</h2>
                  <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                    You're part of the {cohort.name}. Access your course materials and start building.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link to="/dashboard">
                      <Button
                        size="lg"
                        className="bg-white text-gray-900 hover:bg-white/90 shadow-xl shadow-black/20"
                      >
                        Access Your Course
                      </Button>
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Career?</h2>
                  <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                    Join {cohort.enrolledCount.toLocaleString()}+ engineers who have already enrolled in the {cohort.name}.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button
                      onClick={handleEnrollClick}
                      size="lg"
                      className="bg-white text-gray-900 hover:bg-white/90 shadow-xl shadow-black/20"
                    >
                      Enroll Now - ₹{cohort.price.toLocaleString()}
                    </Button>
                    <p className="text-white/70 text-sm">
                      Starts {cohort.startDate} • Limited seats
                    </p>
                  </div>
                </>
              )}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Footer */}
      <footer className="bg-surface-1 border-t border-border py-8">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-6">
              <img src="/AlgoU_yc_white.png" alt="AlgoElevate" className="h-8" />
              <div className="hidden sm:flex items-center gap-1 text-xs text-muted">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Secure payments
              </div>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted">
              <a href="#" className="hover:text-foreground transition">Terms</a>
              <span className="text-border">•</span>
              <a href="#" className="hover:text-foreground transition">Privacy</a>
              <span className="text-border">•</span>
              <a href="#" className="hover:text-foreground transition">Contact</a>
            </div>
            <p className="text-xs text-muted">© 2025 AlgoElevate. All rights reserved.</p>
          </div>
        </Container>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => {
          setShowAuthModal(false);
          setPendingEnroll(false);
        }}
      />

      {/* Payment Modal */}
      {showPaymentModal && (
        <PaymentModal
          cohort={cohort}
          selectedPlan={selectedPlanData}
          user={user}
          isAuthenticated={isAuthenticated}
          onAuthRequired={handleAuthRequired}
          onClose={() => setShowPaymentModal(false)}
        />
      )}
    </div>
  );
}

function PricingCard({ plan, isSelected, onSelect }: { plan: PricingPlan; isSelected: boolean; onSelect: () => void }) {
  const isUpfront = plan.id === "upfront";
  const isMonthly = plan.id === "monthly";
  const isTrial = plan.id === "trial";

  return (
    <div
      onClick={onSelect}
      className={cn(
        "relative bg-card border-2 rounded-2xl transition-all duration-300 cursor-pointer",
        isSelected
          ? "border-primary shadow-lg shadow-primary/20 ring-2 ring-primary/20"
          : "border-border hover:border-primary/50 hover:shadow-lg"
      )}
    >
      {/* Recommended badge */}
      {isUpfront && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <div className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
            <Star className="w-3.5 h-3.5 fill-current" />
            Best Value
          </div>
        </div>
      )}

      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute top-4 right-4">
          <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Check className="w-4 h-4 text-white" />
          </div>
        </div>
      )}

      <div className="p-6 pt-8">
        {/* Badge */}
        <div className="text-center mb-4">
          <Badge variant={isUpfront ? "primary" : isTrial ? "success" : "warning"} className="mb-4">
            {plan.badge}
          </Badge>
          <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
        </div>

        {/* Price */}
        <div className="text-center py-6 border-y border-border my-4">
          {plan.originalPrice ? (
            <div className="mb-1">
              <span className="text-xs text-muted">Regular </span>
              <span className="text-muted line-through text-lg">₹{plan.originalPrice.toLocaleString()}</span>
            </div>
          ) : (
            <p className="text-lg mb-1">&nbsp;</p>
          )}
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-foreground">₹{(plan.price || plan.pricePerMonth)?.toLocaleString()}</span>
            {isMonthly && <span className="text-muted">/month</span>}
          </div>
          <p className="text-sm text-muted mt-2">+ 18% GST</p>
        </div>

        {/* Total */}
        <div className={cn(
          "rounded-xl p-4",
          isSelected ? "bg-primary/10" : "bg-surface-1"
        )}>
          <div className="flex justify-between items-center gap-2">
            <span className="text-muted text-sm">{plan.description}</span>
            <span className="text-xl font-bold text-foreground whitespace-nowrap">₹{plan.total.toLocaleString()}</span>
          </div>
        </div>

        {/* Guarantee/Refund info */}
        <div className="mt-4 pt-4 border-t border-border">
          {isTrial ? (
            <p className="text-xs text-muted text-center">
              Limited content access • Non-refundable
            </p>
          ) : (
            <div className="flex items-center justify-center gap-1.5 text-success">
              <Check className="w-4 h-4" />
              <span className="text-xs font-medium">7-day full refund guarantee</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type PaymentStatus = 'idle' | 'creating-order' | 'processing-payment' | 'verifying' | 'success' | 'failed' | 'cancelled';

interface PaymentModalProps {
  cohort: Cohort;
  selectedPlan: PricingPlan;
  user: { id: string; name: string; email: string; phone?: string; avatar?: string } | null;
  isAuthenticated: boolean;
  onAuthRequired: () => void;
  onClose: () => void;
}

function PaymentModal({ cohort, selectedPlan, user, isAuthenticated, onAuthRequired, onClose }: PaymentModalProps) {
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>('idle');
  const [errorMessage, setErrorMessage] = useState("");

  const handleConfirmPayment = async () => {
    if (!isAuthenticated || !user) {
      onAuthRequired();
      return;
    }

    setPaymentStatus('creating-order');
    setErrorMessage("");

    try {
      const { orderId, amount, currency, demoMode, applicationId } = await api.createOrder({
        name: user.name,
        email: user.email,
        phone: user.phone || "",
        cohortId: cohort.id,
        paymentPlan: selectedPlan.id,
        amount: selectedPlan.total,
      });

      if (demoMode) {
        setPaymentStatus('processing-payment');
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
          await api.createEnrollment({
            cohortId: cohort.id,
            cohortSlug: cohort.slug,
            orderId: orderId,
            amount: selectedPlan.total,
          });
        } catch (e) {
          console.error("Failed to create enrollment:", e);
        }

        setPaymentStatus('success');
        return;
      }

      setPaymentStatus('processing-payment');

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount,
        currency: currency,
        name: "AlgoElevate",
        description: `${cohort.name} - ${selectedPlan.name}`,
        order_id: orderId,
        handler: async (response: any) => {
          setPaymentStatus('verifying');
          try {
            const result = await api.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              applicationId,
            });

            if (result.success) {
              try {
                await api.createEnrollment({
                  cohortId: cohort.id,
                  cohortSlug: cohort.slug,
                  paymentId: response.razorpay_payment_id,
                  orderId: response.razorpay_order_id,
                  amount: selectedPlan.total,
                });
              } catch (e) {
                console.error("Failed to create enrollment:", e);
              }
              setPaymentStatus('success');
            } else {
              setPaymentStatus('failed');
              setErrorMessage('Payment verification failed');
            }
          } catch (error) {
            setPaymentStatus('failed');
            setErrorMessage('Payment verification failed');
          }
        },
        modal: {
          ondismiss: () => {
            setPaymentStatus('cancelled');
          },
          confirm_close: true,
          escape: true,
          animation: true,
          backdropclose: false,
        },
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone || "",
        },
        readonly: {
          email: true,
          contact: !!user.phone,
        },
        theme: {
          color: "#a855f7", // Match primary purple
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error) {
      setPaymentStatus('failed');
      setErrorMessage('Failed to create order. Please try again.');
    }
  };

  const handleRetry = () => {
    setPaymentStatus('idle');
    setErrorMessage("");
  };

  // Modal card styles for different states
  const modalCardBase = "max-w-md w-full bg-gradient-to-br from-gray-900 to-black rounded-2xl backdrop-blur-sm";
  const successGlow = "border border-green-500/30 shadow-[0_0_50px_rgba(34,197,94,0.2)]";
  const errorGlow = "border border-red-500/30 shadow-[0_0_50px_rgba(239,68,68,0.2)]";
  const warningGlow = "border border-orange-500/30 shadow-[0_0_50px_rgba(249,115,22,0.2)]";
  const primaryGlow = "border border-primary/30 shadow-[0_0_50px_rgba(168,85,247,0.2)]";

  // Status screens
  if (paymentStatus === 'success') {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className={cn(modalCardBase, successGlow)}>
          <div className="py-8 px-6 text-center">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-green-500/30">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-white">Payment Successful!</h2>
            <p className="text-gray-400 mb-6">
              Welcome to {cohort.name}! Check your email for further instructions.
            </p>
            <Button onClick={onClose} className="w-full">
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'failed' || paymentStatus === 'cancelled') {
    const isCancelled = paymentStatus === 'cancelled';
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className={cn(modalCardBase, isCancelled ? warningGlow : errorGlow)}>
          <div className="py-8 px-6 text-center">
            <div className={cn(
              "w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ring-1",
              isCancelled ? "bg-orange-500/20 ring-orange-500/30" : "bg-red-500/20 ring-red-500/30"
            )}>
              <XCircle className={cn("w-12 h-12", isCancelled ? "text-orange-500" : "text-red-500")} />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-white">
              {isCancelled ? 'Payment Cancelled' : 'Payment Failed'}
            </h2>
            <p className="text-gray-400 mb-6">
              {errorMessage || 'Your payment was not completed. Please try again.'}
            </p>
            <div className="flex gap-4">
              <Button onClick={onClose} variant="secondary" className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleRetry} className="flex-1">
                Try Again
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStatus === 'creating-order' || paymentStatus === 'processing-payment' || paymentStatus === 'verifying') {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className={cn(modalCardBase, primaryGlow)}>
          <div className="py-8 px-6 text-center">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 ring-1 ring-primary/30">
              <Loader2 className="w-12 h-12 text-primary animate-spin" />
            </div>
            <h2 className="text-2xl font-bold mb-4 text-white">
              {paymentStatus === 'creating-order' && 'Creating Order...'}
              {paymentStatus === 'processing-payment' && 'Processing Payment...'}
              {paymentStatus === 'verifying' && 'Verifying Payment...'}
            </h2>
            <p className="text-gray-400">
              Please do not close this window.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Confirmation screen
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className={cn("max-w-lg w-full bg-gradient-to-br from-gray-900 to-black rounded-2xl", primaryGlow)}>
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="text-xl font-bold text-white">Confirm Your Order</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Course Info */}
          <div className="flex items-start gap-4 mb-6 pb-6 border-b border-white/10">
            <img
              src={cohort.image}
              alt={cohort.name}
              className="w-20 h-14 object-cover rounded-lg ring-1 ring-white/10"
            />
            <div>
              <h3 className="font-semibold text-white">{cohort.name}</h3>
              <p className="text-sm text-gray-400">{cohort.duration} • {cohort.level}</p>
            </div>
          </div>

          {/* User Info */}
          <div className="mb-6 pb-6 border-b border-white/10">
            <h4 className="text-sm font-medium text-gray-400 mb-3">Billing Details</h4>
            {isAuthenticated && user ? (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Name</span>
                  <span className="text-white">{user.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Email</span>
                  <span className="text-white">{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Phone</span>
                    <span className="text-white">{user.phone}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                <p className="text-sm text-gray-300 mb-2">Sign in to complete your purchase</p>
                <p className="text-xs text-gray-500">You'll be prompted to sign in when you proceed</p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-400 mb-3">Order Summary</h4>
            <div className="bg-white/5 rounded-xl p-4 space-y-3 border border-white/10">
              <div className="flex justify-between">
                <span className="text-gray-400">{selectedPlan.name}</span>
                <span className="text-white">₹{(selectedPlan.price || selectedPlan.pricePerMonth)?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">GST (18%)</span>
                <span className="text-white">₹{Math.round((selectedPlan.price || selectedPlan.pricePerMonth || 0) * 0.18).toLocaleString()}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/10">
                <span className="font-semibold text-white">Total</span>
                <span className="text-xl font-bold text-primary">₹{selectedPlan.total.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <Button onClick={handleConfirmPayment} className="w-full" size="lg" glow>
            {isAuthenticated ? `Confirm & Pay ₹${selectedPlan.total.toLocaleString()}` : `Sign In & Pay ₹${selectedPlan.total.toLocaleString()}`}
          </Button>

          <p className="text-xs text-gray-500 text-center mt-4">
            By proceeding, you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
