import { Check, Calendar, Users, Clock, ShieldCheck, ArrowRight, Sparkles, AlertTriangle } from "lucide-react";
import { Link } from "@remix-run/react";
import type { Cohort, PricingTier } from "~/lib/api.server";

interface CohortPricingProps {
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

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function CohortPricing({ cohort }: CohortPricingProps) {
  const daysUntilStart = getDaysUntilStart(cohort.start_date);
  const urgencyLevel = getUrgencyLevel(cohort.spots_remaining, daysUntilStart);

  const tiers = cohort.pricing_tiers || [];
  const sortedTiers = [...tiers]
    .filter((t) => t.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  // Get primary tier for main display
  const primaryTier = sortedTiers.find((t) => t.slug === "upfront") || sortedTiers[0];

  // Get EMI tier if exists
  const emiTier = sortedTiers.find((t) => t.slug === "emi");

  // Check for early bird (if original price exists and discount > 30%)
  const hasEarlyBird = primaryTier && primaryTier.discount_percentage >= 30;

  if (!primaryTier) return null;

  return (
    <section id="pricing" className="section bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Invest in Your <span className="gradient-text">Future</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join this cohort and transform your career
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-2xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl border-2 border-primary-500 bg-white shadow-2xl">
            {/* Early bird banner */}
            {hasEarlyBird && (
              <div className="bg-gradient-to-r from-success-600 to-emerald-600 px-4 py-2 text-center text-sm font-medium text-white">
                <Sparkles className="mr-2 inline-block h-4 w-4" />
                Early Bird: {primaryTier.discount_percentage}% off — Limited time offer!
              </div>
            )}

            {/* Critical urgency banner */}
            {urgencyLevel === "critical" && (
              <div className="bg-red-600 px-4 py-2 text-center text-sm font-medium text-white">
                <AlertTriangle className="mr-2 inline-block h-4 w-4" />
                Only {cohort.spots_remaining} seats left — Enrollment closes in {daysUntilStart} days
              </div>
            )}

            <div className="p-8">
              {/* Cohort dates */}
              <div className="mb-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                <Calendar className="h-4 w-4" />
                <span>
                  {formatDate(cohort.start_date)} — {cohort.end_date ? formatDate(cohort.end_date) : "Ongoing"}
                </span>
              </div>

              {/* Price */}
              <div className="text-center">
                <div className="flex items-baseline justify-center gap-3">
                  <span className="text-5xl font-bold text-gray-900">
                    {formatPrice(primaryTier.price_inr)}
                  </span>
                  {primaryTier.original_price_inr && (
                    <span className="text-2xl text-gray-400 line-through">
                      {formatPrice(primaryTier.original_price_inr)}
                    </span>
                  )}
                </div>

                {/* EMI option */}
                {emiTier && (
                  <p className="mt-2 text-gray-500">
                    or {formatPrice(emiTier.price_inr)}/month EMI available
                  </p>
                )}

                <p className="text-xs text-gray-400 mt-1">+ 18% GST</p>
              </div>

              {/* Urgency indicators */}
              <div className="mt-6 flex items-center justify-center gap-6">
                <div className="flex items-center gap-2">
                  <Users
                    className={`h-5 w-5 ${
                      cohort.spots_remaining <= 10 ? "text-orange-500" : "text-gray-400"
                    }`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      cohort.spots_remaining <= 10 ? "text-orange-600" : "text-gray-500"
                    }`}
                  >
                    {cohort.spots_remaining} of {cohort.max_enrollments} seats left
                  </span>
                </div>
                <div className="h-4 w-px bg-gray-200" />
                <div className="flex items-center gap-2">
                  <Clock
                    className={`h-5 w-5 ${
                      daysUntilStart <= 7 ? "text-orange-500" : "text-gray-400"
                    }`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      daysUntilStart <= 7 ? "text-orange-600" : "text-gray-500"
                    }`}
                  >
                    {daysUntilStart} days to enroll
                  </span>
                </div>
              </div>

              {/* CTA */}
              <Link
                to={`/apply/${cohort.slug}`}
                className="mt-8 flex w-full items-center justify-center gap-2 btn-primary btn-lg"
              >
                Enroll Now
                <ArrowRight className="h-5 w-5" />
              </Link>

              {/* What's included summary */}
              <div className="mt-8 border-t border-gray-100 pt-6">
                <p className="mb-4 text-center text-sm font-medium text-gray-500">
                  Everything included:
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {primaryTier.features.slice(0, 6).map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm text-gray-700"
                    >
                      <Check className="h-4 w-4 shrink-0 text-success-600" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust elements */}
              <div className="mt-6 flex flex-col items-center gap-3 border-t border-gray-100 pt-6">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <ShieldCheck className="h-4 w-4 text-success-600" />
                  7-day money-back guarantee
                </div>
                <p className="text-xs text-gray-400">
                  Secure payment via Razorpay
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Other pricing options */}
        {sortedTiers.length > 1 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-4">Other payment options:</p>
            <div className="flex flex-wrap justify-center gap-4">
              {sortedTiers.map((tier) => (
                <Link
                  key={tier.id}
                  to={`/apply/${cohort.slug}?tier=${tier.slug}`}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
                >
                  {tier.name}: {formatPrice(tier.price_inr)}
                  {tier.slug === "emi" && "/mo"}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
