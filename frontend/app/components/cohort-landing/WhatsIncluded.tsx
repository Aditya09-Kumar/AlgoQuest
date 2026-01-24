import {
  Video,
  Users,
  MessageCircle,
  Briefcase,
  FileText,
  Award,
  Clock,
  Headphones,
  Code,
  RefreshCw,
  Database,
  Settings,
  Bot,
  Cloud,
  Box,
  Server,
  GitBranch,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import type { Cohort } from "~/lib/api.server";

interface WhatsIncludedProps {
  cohort: Cohort;
}

// Icon mapping from string names to Lucide components
const iconMap: Record<string, LucideIcon> = {
  video: Video,
  users: Users,
  "message-circle": MessageCircle,
  briefcase: Briefcase,
  "file-text": FileText,
  award: Award,
  clock: Clock,
  headphones: Headphones,
  code: Code,
  "refresh-cw": RefreshCw,
  database: Database,
  settings: Settings,
  bot: Bot,
  cloud: Cloud,
  box: Box,
  server: Server,
  "git-branch": GitBranch,
  "graduation-cap": GraduationCap,
};

// Default inclusions if not provided by API
const defaultInclusions = [
  {
    icon: "video",
    title: "Live Sessions",
    description: "2x per week with industry experts. All sessions recorded for lifetime access.",
  },
  {
    icon: "users",
    title: "1:1 Mentorship",
    description: "Personal guidance from FAANG engineers who've been in your shoes.",
  },
  {
    icon: "message-circle",
    title: "Community Access",
    description: "Private Discord with fellow learners, mentors, and alumni network.",
  },
  {
    icon: "briefcase",
    title: "Real Projects",
    description: "Build production-ready projects that you can showcase to recruiters.",
  },
  {
    icon: "file-text",
    title: "Interview Prep",
    description: "Mock interviews, resume reviews, and LinkedIn optimization.",
  },
  {
    icon: "award",
    title: "Certificate",
    description: "Industry-recognized certificate to boost your credibility.",
  },
  {
    icon: "clock",
    title: "Flexible Learning",
    description: "Access content 24/7. Learn at your own pace with recorded sessions.",
  },
  {
    icon: "headphones",
    title: "Doubt Support",
    description: "Get your questions answered within 24 hours by mentors.",
  },
];

export function WhatsIncluded({ cohort }: WhatsIncludedProps) {
  const landing = cohort.landing_content;

  // Use API data or fallback to defaults
  const inclusions = landing?.inclusions?.length ? landing.inclusions : defaultInclusions;

  return (
    <section className="section bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to <span className="gradient-text">Succeed</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We've packed everything you need into one comprehensive program
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {inclusions.map((item, index) => {
            const iconName = typeof item.icon === "string" ? item.icon : "award";
            const Icon = iconMap[iconName] || Award;
            return (
              <div
                key={item.title || index}
                className="p-6 bg-gray-50 rounded-xl hover:bg-primary-50 hover:border-primary-200 border border-transparent transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
