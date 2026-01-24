import { Calendar, Users, Clock, ArrowRight, Play } from "lucide-react";
import { Link } from "@remix-run/react";
import type { Cohort } from "~/lib/api.server";

interface CohortHeroProps {
  cohort: Cohort;
}

function getUrgencyLevel(spotsRemaining: number, daysUntilStart: number): "low" | "medium" | "high" | "critical" {
  if (spotsRemaining <= 5 || daysUntilStart <= 3) return "critical";
  if (spotsRemaining <= 15 || daysUntilStart <= 7) return "high";
  if (spotsRemaining <= 30 || daysUntilStart <= 14) return "medium";
  return "low";
}

function getDaysUntilStart(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  const diff = start.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function formatPrice(priceInr: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(priceInr);
}

// Default stats if not provided by API
const defaultStats = [
  { value: "10+", label: "Weeks" },
  { value: "50+", label: "Hours" },
  { value: "1:1", label: "Mentorship" },
  { value: "100%", label: "Placement Support" },
];

export function CohortHero({ cohort }: CohortHeroProps) {
  const daysUntilStart = getDaysUntilStart(cohort.start_date);
  const urgencyLevel = getUrgencyLevel(cohort.spots_remaining, daysUntilStart);
  const landing = cohort.landing_content;

  const urgencyColors = {
    low: "text-gray-500",
    medium: "text-yellow-600",
    high: "text-orange-500",
    critical: "text-red-500",
  };

  // Get primary pricing tier (upfront or first tier)
  const tiers = cohort.pricing_tiers || [];
  const primaryTier = tiers.find((t) => t.slug === "upfront") || tiers[0];

  // Use API stats or fallback to defaults
  const stats = landing?.stats?.length ? landing.stats : defaultStats;

  // Use API headline/subheadline or fallback to cohort name/description
  const headline = landing?.hero_headline || cohort.name;
  const subheadline = landing?.hero_subheadline || cohort.description;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white pb-16 pt-8">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary-500/5 blur-3xl" />
      </div>

      <div className="container-custom">
        <div className="mx-auto max-w-5xl">
          {/* Cohort badge */}
          <div className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-primary-500" />
              Limited Seats Available
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-center text-4xl font-bold tracking-tight text-gray-900 md:text-5xl lg:text-6xl">
            {headline}
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-gray-600 md:text-xl">
            {subheadline}
          </p>

          {/* Video Placeholder or actual video */}
          <div className="relative mx-auto mt-10 max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-900 shadow-2xl">
              {landing?.video_url ? (
                <div className="aspect-video">
                  <iframe
                    src={landing.video_url.replace("watch?v=", "embed/")}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="aspect-video flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                  <button className="flex items-center justify-center w-20 h-20 rounded-full bg-white/10 hover:bg-white/20 transition-colors border border-white/20">
                    <Play className="w-8 h-8 text-white ml-1" fill="white" />
                  </button>
                </div>
              )}
            </div>

            {/* Floating urgency badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
              <div className={`flex items-center gap-4 rounded-full border bg-white px-6 py-3 shadow-lg ${urgencyLevel === "critical" ? "border-red-200" : "border-gray-200"}`}>
                <div className="flex items-center gap-2">
                  <Users className={`h-4 w-4 ${urgencyColors[urgencyLevel]}`} />
                  <span className={`text-sm font-medium ${urgencyColors[urgencyLevel]}`}>
                    {cohort.spots_remaining} seats left
                  </span>
                </div>
                <div className="h-4 w-px bg-gray-200" />
                <div className="flex items-center gap-2">
                  <Clock className={`h-4 w-4 ${urgencyColors[urgencyLevel]}`} />
                  <span className={`text-sm font-medium ${urgencyColors[urgencyLevel]}`}>
                    {daysUntilStart} days to enroll
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-14 flex flex-col items-center gap-4">
            {/* Price display */}
            {primaryTier && (
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-gray-900">
                  {formatPrice(primaryTier.price_inr)}
                </span>
                {primaryTier.original_price_inr && (
                  <span className="text-xl text-gray-400 line-through">
                    {formatPrice(primaryTier.original_price_inr)}
                  </span>
                )}
                {primaryTier.discount_percentage > 0 && (
                  <span className="rounded-full bg-success-100 px-3 py-1 text-sm font-medium text-success-700">
                    Save {primaryTier.discount_percentage}%
                  </span>
                )}
              </div>
            )}

            {/* CTA buttons */}
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <Link
                to={`/apply/${cohort.slug}`}
                className="btn-primary btn-lg inline-flex items-center gap-2"
              >
                Apply Now
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a
                href="#curriculum"
                className="btn-outline btn-lg"
              >
                View Curriculum
              </a>
            </div>

            {/* Start date & refund policy */}
            <div className="flex flex-col items-center gap-1">
              <p className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar className="h-4 w-4" />
                Cohort starts{" "}
                {new Date(cohort.start_date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
              {landing?.refund_policy && (
                <p className="text-xs text-gray-400">{landing.refund_policy}</p>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={stat.label || index} className="text-center">
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
