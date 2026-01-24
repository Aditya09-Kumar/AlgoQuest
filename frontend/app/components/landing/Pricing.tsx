import { Check, Zap, Clock, CreditCard, Calendar, Users, ChevronRight } from "lucide-react";
import { Link } from "@remix-run/react";
import type { Cohort, PricingTier } from "~/lib/api.server";

interface PricingProps {
  cohorts: Cohort[];
}

// Icon mapping for tier slugs
const tierIcons = {
  trial: Clock,
  upfront: Zap,
  emi: CreditCard,
} as const;

function formatPrice(priceInr: number): string {
  return priceInr.toLocaleString("en-IN");
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function CohortCard({ cohort }: { cohort: Cohort }) {
  const tiers = cohort.pricing_tiers ?? [];
  const sortedTiers = [...tiers]
    .filter((t) => t.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  // Get the best value tier (upfront or first tier)
  const primaryTier = sortedTiers.find((t) => t.slug === "upfront") || sortedTiers[0];

  if (!primaryTier) return null;

  return (
    <div className="card p-6 flex flex-col h-full">
      {/* Cohort Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900">{cohort.name}</h3>
        <p className="text-gray-600 text-sm mt-2 line-clamp-2">
          {cohort.description}
        </p>
      </div>

      {/* Cohort Meta */}
      <div className="flex flex-wrap gap-3 mb-5 text-sm text-gray-500">
        <div className="flex items-center gap-1">
          <Calendar size={14} className="text-primary-500" />
          <span>Starts {formatDate(cohort.start_date)}</span>
        </div>
        <div className="flex items-center gap-1">
          <Users size={14} className="text-primary-500" />
          <span>{cohort.spots_remaining} spots left</span>
        </div>
      </div>

      {/* Price Display */}
      <div className="mb-4">
        {primaryTier.original_price_inr && (
          <span className="text-gray-400 line-through text-sm">
            Rs. {formatPrice(primaryTier.original_price_inr)}
          </span>
        )}
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-gray-900">
            Rs. {formatPrice(primaryTier.price_inr)}
          </span>
          {primaryTier.discount_percentage > 0 && (
            <span className="px-2 py-0.5 bg-success-100 text-success-700 text-xs font-medium rounded">
              {primaryTier.discount_percentage}% off
            </span>
          )}
        </div>
        <p className="text-xs text-gray-400 mt-1">+ 18% GST</p>
      </div>

      {/* Key Features (top 4) */}
      <ul className="space-y-2 mb-6 flex-grow">
        {primaryTier.features.slice(0, 4).map((feature, index) => (
          <li key={index} className="flex items-start text-sm">
            <Check size={16} className="text-success-500 mr-2 mt-0.5 shrink-0" />
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
        {primaryTier.features.length > 4 && (
          <li className="text-sm text-primary-600 font-medium">
            +{primaryTier.features.length - 4} more features
          </li>
        )}
      </ul>

      {/* Pricing Options Preview */}
      {sortedTiers.length > 1 && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500 mb-2">Payment options:</p>
          <div className="flex flex-wrap gap-2">
            {sortedTiers.map((tier) => {
              const Icon = tierIcons[tier.slug] || Zap;
              return (
                <span
                  key={tier.id}
                  className="inline-flex items-center gap-1 px-2 py-1 bg-white border border-gray-200 rounded text-xs text-gray-600"
                >
                  <Icon size={12} />
                  {tier.name}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* CTA */}
      <Link
        to={`/cohorts/${cohort.slug}`}
        className="btn-primary btn-md w-full text-center flex items-center justify-center gap-2"
      >
        View Program
        <ChevronRight size={16} />
      </Link>
    </div>
  );
}

export function Pricing({ cohorts }: PricingProps) {
  // Sort cohorts by start date
  const sortedCohorts = [...cohorts].sort(
    (a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
  );

  return (
    <section id="pricing" className="section bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your <span className="gradient-text">Program</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select the program that matches your goals. All programs include live
            mentorship, hands-on projects, and career support.
          </p>
        </div>

        {sortedCohorts.length > 0 ? (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {sortedCohorts.map((cohort) => (
                <CohortCard key={cohort.id} cohort={cohort} />
              ))}
            </div>

            <p className="text-center text-gray-500 text-sm mt-8">
              All prices are in INR. EMI options available at checkout.
            </p>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No programs available at the moment. Check back soon!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
