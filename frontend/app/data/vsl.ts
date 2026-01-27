// VSL Page Configuration Data

export const heroConfig = {
  headline: "From Zero to ₹50 LPA in 6 Months",
  subheadline:
    "Stop watching tutorials. Start building production systems. Join 5,000+ engineers who transformed their careers with our cohort programs.",
  ctaText: "Join Cohort 7 - Limited Seats",
  ctaHref: "#pricing",
  urgencyText: "Cohort 7 starts February 1st",
  videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Replace with actual VSL video
  posterUrl: undefined, // Add poster image URL
  stats: [
    { value: "27+", label: "GSoC Selections" },
    { value: "₹1.5Cr", label: "Highest Package" },
    { value: "500+", label: "Placements" },
    { value: "4.9/5", label: "Rating" },
  ],
};

export const countdownConfig = {
  // Set enrollment deadline (adjust as needed)
  enrollmentDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
  seatsLeft: 23,
  cohortNumber: 7,
  cohortStartDate: "February 1st, 2026",
};

export const companies = [
  // Row 1
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { name: "Uber", logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" },
  { name: "Adobe", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Adobe_Corporate_logo.svg/2560px-Adobe_Corporate_logo.svg.png" },
  { name: "LinkedIn", logo: "https://www.logo.wine/a/logo/LinkedIn/LinkedIn-Logo.wine.svg" },
  { name: "PayPal", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" },
  // Row 2
  { name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" },
  { name: "Atlassian", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Atlassian-logo.svg/1280px-Atlassian-logo.svg.png" },
  { name: "Qualcomm", logo: "https://www.logo.wine/a/logo/Qualcomm/Qualcomm-Logo.wine.svg" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/960px-IBM_logo.svg.png" },
  { name: "Walmart", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg" },
  { name: "Dream11", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Dream11_Logo_2023.png" },
  { name: "Groww", logo: "https://groww.in/groww-logo-270.png" },
];

export const problemPoints = [
  {
    problem: "Stuck in tutorial hell?",
    description: "Watching 100+ hours of tutorials but can't build anything real",
    icon: "😫",
  },
  {
    problem: "Rejected in interviews?",
    description: "Applied to 50+ companies, rejected from all",
    icon: "❌",
  },
  {
    problem: "Building CRUD apps?",
    description: "While others are building systems that serve millions",
    icon: "🔄",
  },
  {
    problem: "No mentor or guidance?",
    description: "Learning alone without feedback or direction",
    icon: "🧭",
  },
];

export const transformations = [
  {
    before: "Watching tutorials",
    after: "Building production systems",
    icon: "🎬",
  },
  {
    before: "Applying to 100 jobs",
    after: "Getting referrals from alumni",
    icon: "📝",
  },
  {
    before: "₹6 LPA salary",
    after: "₹25+ LPA salary",
    icon: "💰",
  },
  {
    before: "Imposter syndrome",
    after: "Confident engineer",
    icon: "🧠",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "SDE-2",
    company: "Google",
    previousRole: "Fresher (BCA Graduate)",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul",
    content:
      "I went from a complete fresher to landing a ₹45 LPA package at Google. The system design sessions and mock interviews were game-changers. The 1:1 mentorship helped me understand exactly what FAANG companies are looking for.",
    rating: 5,
    salaryBefore: "₹0",
    salaryAfter: "₹45 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    featured: true,
    type: "salary" as const,
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Senior Engineer",
    company: "Stripe",
    previousRole: "TCS (₹4 LPA)",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
    content:
      "Left my ₹4 LPA TCS job, joined the cohort, and within 6 months I was at Stripe. The hands-on projects and mentor guidance made all the difference. Building a real payment system during the cohort directly helped in my Stripe interview.",
    rating: 5,
    salaryBefore: "₹4 LPA",
    salaryAfter: "₹65 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    featured: true,
    type: "salary" as const,
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Tech Lead",
    company: "Amazon",
    previousRole: "SDE-1 at startup",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=amit",
    content:
      "The curriculum is incredibly well-structured. I went from a mid-level developer to Tech Lead at Amazon. The peer learning environment pushed me to achieve more. The system design deep-dives were exactly what I needed.",
    rating: 5,
    salaryBefore: "₹18 LPA",
    salaryAfter: "₹52 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    type: "salary" as const,
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "ML Engineer",
    company: "Meta",
    previousRole: "Fresher (Tier-3 college)",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=sneha",
    content:
      "Coming from a tier-3 college, I never thought I'd work at a FAANG. This program gave me the skills, confidence, and network to make it happen. The mock interviews with actual FAANG engineers were invaluable.",
    rating: 5,
    salaryBefore: "₹0",
    salaryAfter: "₹58 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    featured: true,
    type: "salary" as const,
  },
  {
    id: 5,
    name: "Vikram Singh",
    role: "Staff Engineer",
    company: "Microsoft",
    previousRole: "SDE-1 at Infosys",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=vikram",
    content:
      "Best investment in my career. The deep-dive into system design and distributed systems helped me crack the Staff Engineer interview at Microsoft. The alumni network referrals fast-tracked my application.",
    rating: 5,
    salaryBefore: "₹8 LPA",
    salaryAfter: "₹72 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    type: "salary" as const,
  },
  {
    id: 6,
    name: "Ananya Gupta",
    role: "Founding Engineer",
    company: "YC Startup",
    previousRole: "Freelancer",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=ananya",
    content:
      "The portfolio projects I built during the cohort helped me land a founding engineer role at a YC-backed startup. Now I have equity and a great salary! The real-world projects set me apart from other candidates.",
    rating: 5,
    salaryBefore: "₹6 LPA",
    salaryAfter: "₹40 LPA + Equity",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    type: "text" as const,
  },
  {
    id: 7,
    name: "Karthik Menon",
    role: "Backend Engineer",
    company: "Netflix",
    previousRole: "Fresher (NIT Graduate)",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=karthik",
    content:
      "The video streaming project we built was basically Netflix lite. When I walked into the interview explaining how I handled video transcoding and CDN distribution, the interviewers were impressed. Got the offer the same week!",
    rating: 5,
    salaryBefore: "₹0",
    salaryAfter: "₹62 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    type: "salary" as const,
  },
  {
    id: 8,
    name: "Deepika Nair",
    role: "SDE-2",
    company: "Uber",
    previousRole: "TCS (₹5 LPA)",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=deepika",
    content:
      "Service-based to product-based transition was my dream. The cohort not only taught me the skills but also gave me confidence. The mock interviews helped me understand exactly what top companies look for.",
    rating: 5,
    salaryBefore: "₹5 LPA",
    salaryAfter: "₹48 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    type: "salary" as const,
  },
  {
    id: 9,
    name: "Arjun Mehta",
    role: "Senior SDE",
    company: "Coinbase",
    previousRole: "SDE at Infosys (₹7 LPA)",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=arjun",
    content:
      "From Infosys to Coinbase in 8 months. The blockchain module was exactly what I needed. Building a crypto exchange simulator during the cohort directly helped in my interviews.",
    rating: 5,
    salaryBefore: "₹7 LPA",
    salaryAfter: "₹55 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    type: "salary" as const,
  },
  {
    id: 10,
    name: "Meera Joshi",
    role: "Platform Engineer",
    company: "Shopify",
    previousRole: "Fresher (BITS Pilani)",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=meera",
    content:
      "As a fresher, I was lost in tutorial hell. The structured curriculum and project-based learning changed everything. The payment gateway project impressed Shopify interviewers so much they fast-tracked my offer.",
    rating: 5,
    salaryBefore: "₹0",
    salaryAfter: "₹42 LPA",
    videoUrl: undefined,
    linkedinUrl: "https://linkedin.com",
    featured: true,
    type: "text" as const,
  },
];

// Salary reveal data for the interactive cards
export const salaryReveals = [
  {
    name: "Rahul S.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=rahul",
    previousCompany: "Fresher",
    currentCompany: "Google",
    salaryBefore: "₹0",
    salaryAfter: "₹45 LPA",
    percentIncrease: 100,
    timeline: "6 months",
  },
  {
    name: "Priya P.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=priya",
    previousCompany: "TCS",
    currentCompany: "Stripe",
    salaryBefore: "₹4 LPA",
    salaryAfter: "₹65 LPA",
    percentIncrease: 1525,
    timeline: "6 months",
  },
  {
    name: "Vikram S.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=vikram",
    previousCompany: "Infosys",
    currentCompany: "Microsoft",
    salaryBefore: "₹8 LPA",
    salaryAfter: "₹72 LPA",
    percentIncrease: 800,
    timeline: "8 months",
  },
  {
    name: "Sneha R.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=sneha",
    previousCompany: "Tier-3 College",
    currentCompany: "Meta",
    salaryBefore: "₹0",
    salaryAfter: "₹58 LPA",
    percentIncrease: 100,
    timeline: "7 months",
  },
  {
    name: "Karthik M.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=karthik",
    previousCompany: "NIT Graduate",
    currentCompany: "Netflix",
    salaryBefore: "₹0",
    salaryAfter: "₹62 LPA",
    percentIncrease: 100,
    timeline: "5 months",
  },
  {
    name: "Deepika N.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=deepika",
    previousCompany: "TCS",
    currentCompany: "Uber",
    salaryBefore: "₹5 LPA",
    salaryAfter: "₹48 LPA",
    percentIncrease: 860,
    timeline: "6 months",
  },
];

export const faqs = [
  {
    question: "What if I can't attend live sessions?",
    answer:
      "All live sessions are recorded and available within 24 hours. You'll have lifetime access to recordings, plus you can catch up during office hours or through our async Discord community.",
  },
  {
    question: "Is this worth it for experienced developers?",
    answer:
      "Our cohorts have SDE-2 and SDE-3 level engineers who wanted to level up their system design skills. The advanced modules on distributed systems, scalability, and architecture are specifically designed for experienced developers aiming for senior/staff roles.",
  },
  {
    question: "What's the refund policy?",
    answer:
      "We offer a 7-day no-questions-asked refund policy. If you're not satisfied within the first week, you'll get a full refund. We're confident you'll love the program.",
  },
  {
    question: "How is this different from YouTube tutorials?",
    answer:
      "Three key differences: 1) Structured curriculum with accountability and deadlines, 2) Live mentorship and code reviews from industry experts, 3) A peer community for networking and job referrals. Our placement rate speaks for itself.",
  },
  {
    question: "What kind of projects will I build?",
    answer:
      "You'll build production-grade systems: a real-time chat app (like Discord), a payment gateway (like Razorpay), a video streaming platform (like Netflix), and an AI-powered search engine. These projects go directly into your portfolio.",
  },
  {
    question: "Do you provide job placement assistance?",
    answer:
      "Yes! We provide resume reviews, mock interviews, and direct referrals to our hiring partners (which include Google, Amazon, Microsoft, Stripe, and 50+ other companies). Our alumni network is also very active in referring candidates.",
  },
];

export const instructors = [
  {
    name: "Harkirat Singh",
    role: "Founder & Lead Instructor",
    bio: "Ex-Google, 10+ years in tech. Built systems serving 100M+ users. Passionate about democratizing tech education.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=harkirat",
    credentials: ["Ex-Google", "100M+ users served", "500+ engineers mentored"],
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      youtube: "https://youtube.com",
    },
  },
  {
    name: "Arpit Bhayani",
    role: "System Design Expert",
    bio: "Ex-Amazon, specializes in distributed systems and database internals. Created one of the most popular system design courses.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=arpit",
    credentials: ["Ex-Amazon", "System Design Expert", "200K+ YouTube subscribers"],
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      youtube: "https://youtube.com",
    },
  },
  {
    name: "Hitesh Choudhary",
    role: "Full Stack & AI Instructor",
    bio: "Ex-CTO, 15+ years in tech. Built multiple successful products and taught programming to millions online.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=hitesh",
    credentials: ["Ex-CTO", "1M+ students", "Full Stack Expert"],
    social: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      youtube: "https://youtube.com",
    },
  },
];

export const pricingConfig = {
  currency: "INR",
  currencySymbol: "₹",
  originalPrice: 60000,
  discountedPrice: 35400,
  emiPrice: 17700,
  emiMonths: 3,
  trialPrice: 5900,
  trialDays: 14,
};

export const curriculumModules = [
  {
    week: "Week 1-2",
    title: "JavaScript & TypeScript Mastery",
    description:
      "Build a rock-solid foundation in modern JavaScript and TypeScript that will power everything you build.",
    topics: [
      "Advanced JS patterns",
      "TypeScript fundamentals",
      "Async programming",
      "Error handling",
      "Testing basics",
      "Build tooling",
    ],
    project: "Build a CLI tool with TypeScript that automates developer workflows",
    duration: "20+ hours of content",
  },
  {
    week: "Week 3-4",
    title: "Backend Development & APIs",
    description:
      "Learn to build scalable, secure backend systems using Node.js, Express, and modern API design.",
    topics: [
      "Node.js internals",
      "Express.js deep dive",
      "REST API design",
      "Authentication & JWT",
      "Database design (SQL/NoSQL)",
      "Rate limiting & caching",
    ],
    project: "Build a production-ready REST API with auth, caching, and rate limiting",
    duration: "25+ hours of content",
  },
  {
    week: "Week 5-6",
    title: "Frontend & React Ecosystem",
    description:
      "Master React and its ecosystem to build beautiful, performant user interfaces.",
    topics: [
      "React fundamentals",
      "State management",
      "React Query & SWR",
      "Next.js / React Router",
      "Tailwind CSS",
      "Component patterns",
    ],
    project: "Build a real-time dashboard with live data updates and responsive design",
    duration: "25+ hours of content",
  },
  {
    week: "Week 7-8",
    title: "System Design Fundamentals",
    description:
      "Learn to design systems that scale to millions of users - the key skill for senior roles.",
    topics: [
      "Scalability patterns",
      "Load balancing",
      "Database sharding",
      "Caching strategies",
      "Message queues",
      "Microservices",
    ],
    project: "Design and implement a URL shortener that handles 1M+ requests/day",
    duration: "20+ hours of content",
  },
  {
    week: "Week 9-10",
    title: "DevOps & Cloud Deployment",
    description:
      "Deploy your applications to the cloud with CI/CD, Docker, and Kubernetes.",
    topics: [
      "Docker fundamentals",
      "Kubernetes basics",
      "CI/CD pipelines",
      "AWS/GCP essentials",
      "Monitoring & logging",
      "Infrastructure as Code",
    ],
    project: "Deploy a multi-container app to Kubernetes with automated CI/CD",
    duration: "20+ hours of content",
  },
  {
    week: "Week 11-12",
    title: "Capstone & Career Prep",
    description:
      "Build your capstone project and prepare for interviews at top companies.",
    topics: [
      "Capstone project",
      "DSA interview prep",
      "System design interviews",
      "Resume optimization",
      "Mock interviews",
      "Salary negotiation",
    ],
    project: "Full-stack capstone: Build a production app from scratch to deployment",
    duration: "30+ hours of content",
  },
];

export const bonuses = [
  {
    title: "DSA Interview Crash Course",
    description:
      "50+ hours of Data Structures & Algorithms content with 200+ practice problems solved step-by-step.",
    value: "₹15,000",
    features: ["200+ problems", "Video solutions", "Company-specific prep", "Pattern recognition"],
  },
  {
    title: "System Design Interview Guide",
    description:
      "Complete system design interview preparation with 20+ real company case studies.",
    value: "₹10,000",
    features: ["20+ case studies", "FAANG patterns", "Template frameworks", "Mock sessions"],
  },
  {
    title: "Resume & LinkedIn Optimization",
    description:
      "Get your resume and LinkedIn profile reviewed and optimized by industry experts.",
    value: "₹5,000",
    features: ["Personal review", "ATS optimization", "LinkedIn makeover", "Cover letter templates"],
  },
  {
    title: "Lifetime Community Access",
    description:
      "Join our private Discord community with 5000+ engineers for networking and job referrals.",
    value: "₹10,000",
    features: ["Job referrals", "Study groups", "Mentor access", "Alumni network"],
  },
  {
    title: "Mock Interview Sessions",
    description:
      "3 mock interview sessions with engineers from FAANG companies with detailed feedback.",
    value: "₹9,000",
    features: ["3 sessions", "FAANG interviewers", "Detailed feedback", "Recording included"],
  },
];
