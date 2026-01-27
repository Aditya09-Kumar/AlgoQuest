export interface Cohort {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: string;
  color: string;
  image: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  enrolledCount: number;
  startDate: string;
  price: number;
  originalPrice: number;
  features: string[];
  curriculum: {
    title: string;
    topics: string[];
  }[];
}

export const cohorts: Cohort[] = [
  {
    id: "ai-engineer",
    name: "AI Engineer Cohort",
    slug: "ai-engineer",
    description: "Master the skills to build and deploy production-ready AI systems",
    longDescription: "Become a skilled AI Engineer capable of designing, building, and deploying production-ready AI systems. Learn from industry experts and work on real-world projects.",
    icon: "",
    color: "from-purple-500 to-indigo-600",
    image: "https://placehold.co/600x400/4c1d95/e9d5ff.png?text=AI%0AEngineering&font=roboto",
    duration: "12 weeks",
    level: "Intermediate",
    enrolledCount: 2847,
    startDate: "Feb 1, 2025",
    price: 35400,
    originalPrice: 60000,
    features: [
      "12-week intensive program",
      "Live sessions with industry experts",
      "Hands-on projects",
      "1:1 mentorship",
      "Career support",
      "Certificate of completion"
    ],
    curriculum: [
      {
        title: "Foundation",
        topics: ["Python for AI", "Mathematics for ML", "Data Processing"]
      },
      {
        title: "Machine Learning",
        topics: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation"]
      },
      {
        title: "Deep Learning",
        topics: ["Neural Networks", "CNNs", "RNNs & Transformers"]
      },
      {
        title: "Production AI",
        topics: ["MLOps", "Model Deployment", "Monitoring & Scaling"]
      }
    ]
  },
  {
    id: "system-design",
    name: "System Design Cohort",
    slug: "system-design",
    description: "Learn to design scalable, reliable, and maintainable systems",
    longDescription: "Master the art of designing large-scale distributed systems. Learn the principles and patterns used by top tech companies to build systems that serve millions of users.",
    icon: "",
    color: "from-emerald-500 to-teal-600",
    image: "https://placehold.co/600x400/064e3b/a7f3d0.png?text=System%0ADesign&font=roboto",
    duration: "10 weeks",
    level: "Advanced",
    enrolledCount: 1923,
    startDate: "Feb 1, 2025",
    price: 35400,
    originalPrice: 60000,
    features: [
      "10-week comprehensive program",
      "Real case studies",
      "Architecture reviews",
      "Mock interviews",
      "Industry mentors",
      "Interview preparation"
    ],
    curriculum: [
      {
        title: "Fundamentals",
        topics: ["Scalability", "Load Balancing", "Caching"]
      },
      {
        title: "Data Systems",
        topics: ["Databases", "Data Partitioning", "Replication"]
      },
      {
        title: "Distributed Systems",
        topics: ["CAP Theorem", "Consensus", "Message Queues"]
      },
      {
        title: "Case Studies",
        topics: ["URL Shortener", "Twitter", "Netflix"]
      }
    ]
  },
  {
    id: "ai-development",
    name: "AI Development Cohort",
    slug: "ai-development",
    description: "Build intelligent applications using cutting-edge AI technologies",
    longDescription: "Learn to integrate AI capabilities into applications. Master LLMs, prompt engineering, RAG, and build AI-powered products that users love.",
    icon: "",
    color: "from-orange-500 to-red-600",
    image: "https://placehold.co/600x400/7c2d12/fed7aa.png?text=AI%0ADevelopment&font=roboto",
    duration: "8 weeks",
    level: "Beginner",
    enrolledCount: 3156,
    startDate: "Feb 1, 2025",
    price: 35400,
    originalPrice: 60000,
    features: [
      "8-week practical program",
      "Project-based learning",
      "AI tools & frameworks",
      "Community access",
      "Portfolio projects",
      "Job referrals"
    ],
    curriculum: [
      {
        title: "AI Fundamentals",
        topics: ["LLM Basics", "Prompt Engineering", "API Integration"]
      },
      {
        title: "Building with AI",
        topics: ["RAG Systems", "Vector Databases", "Embeddings"]
      },
      {
        title: "Advanced Techniques",
        topics: ["Fine-tuning", "Agents", "Function Calling"]
      },
      {
        title: "Production",
        topics: ["Cost Optimization", "Safety & Guardrails", "Deployment"]
      }
    ]
  }
];

export const pricingPlans = [
  {
    id: "upfront",
    name: "Pay Upfront",
    badge: "SAVE 50%",
    originalPrice: 60000,
    price: 30000,
    gstRate: 0.18,
    total: 35400,
    description: "One-time payment",
    highlight: true
  },
  {
    id: "monthly",
    name: "Monthly EMI",
    badge: "SAVE 25%",
    originalPrice: 60000,
    pricePerMonth: 15000,
    gstRate: 0.18,
    total: 17700,
    description: "First Payment",
    highlight: false
  },
  {
    id: "trial",
    name: "Starter Access",
    badge: "2-WEEK TRIAL",
    price: 5000,
    gstRate: 0.18,
    total: 5900,
    description: "Limited access, non-refundable",
    highlight: false
  }
];

export function getCohortBySlug(slug: string): Cohort | undefined {
  return cohorts.find(c => c.slug === slug);
}
