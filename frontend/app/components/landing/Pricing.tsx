import { Check, Zap, Clock, CreditCard } from "lucide-react";
import { Link } from "@remix-run/react";
import type { Cohort, PricingTier } from "~/lib/api.server";

interface PricingProps {
  cohort: Cohort | null;
}

// Icon mapping for tier slugs
const tierIcons = {
  trial: Clock,
  upfront: Zap,
  emi: CreditCard,
} as const;

// Fallback data if API fails
const fallbackTiers = [
  {
    id: "fallback-trial",
    name: "14-Day Trial",
    slug: "trial" as const,
    description: "Try before you commit",
    price: 500000,
    price_inr: 5000,
    original_price: null,
    original_price_inr: null,
    discount_percentage: 0,
    features: [
      "Access to Week 1-2 content",
      "Live class recordings",
      "Community access",
      "Upgrade anytime",
    ],
    duration_days: 14,
    is_active: true,
    display_order: 1,
  },
  {
    id: "fallback-upfront",
    name: "Full Program",
    slug: "upfront" as const,
    description: "Best value - Save 50%",
    price: 3000000,
    price_inr: 30000,
    original_price: 6000000,
    original_price_inr: 60000,
    discount_percentage: 50,
    features: [
      "Complete 10-week curriculum",
      "Live mentorship sessions",
      "1:1 doubt clearing",
      "Project reviews",
      "Placement support",
      "Lifetime community access",
      "Certificate of completion",
    ],
    duration_days: null,
    is_active: true,
    display_order: 2,
  },
  {
    id: "fallback-emi",
    name: "Monthly EMI",
    slug: "emi" as const,
    description: "Pay as you learn",
    price: 1500000,
    price_inr: 15000,
    original_price: 2000000,
    original_price_inr: 20000,
    discount_percentage: 25,
    features: [
      "Complete 10-week curriculum",
      "Live mentorship sessions",
      "1:1 doubt clearing",
      "Project reviews",
      "Placement support",
      "Community access",
    ],
    duration_days: null,
    is_active: true,
    display_order: 3,
  },
];

function formatPrice(priceInr: number): string {
  return priceInr.toLocaleString("en-IN");
}

export function Pricing({ cohort }: PricingProps) {
  // Use API data or fallback
  const tiers = cohort?.pricing_tiers ?? fallbackTiers;
  const cohortSlug = cohort?.slug ?? "upcoming";

  // Sort by display_order and find the popular one (upfront)
  const sortedTiers = [...tiers]
    .filter((t) => t.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  return (
    <section id="pricing" className="section bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Invest in Your <span className="gradient-text">Future</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose the plan that works best for you. All plans include our
            proven curriculum and mentorship.
          </p>
          {cohort && (
            <p className="text-sm text-primary-600 mt-2 font-medium">
              {cohort.name} &middot; Starting {new Date(cohort.start_date).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
            </p>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {sortedTiers.map((tier) => {
            const isPopular = tier.slug === "upfront";
            const Icon = tierIcons[tier.slug] || Zap;
            const period = tier.slug === "emi" ? "/month" : "one-time";

            return (
              <div
                key={tier.id}
                className={`card p-6 md:p-8 relative ${
                  isPopular
                    ? "ring-2 ring-primary-500 shadow-lg scale-105"
                    : ""
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                      isPopular
                        ? "bg-primary-600 text-white"
                        : "bg-primary-100 text-primary-600"
                    }`}
                  >
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {tier.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{tier.description}</p>
                </div>

                <div className="text-center mb-6">
                  {tier.original_price_inr && (
                    <span className="text-gray-400 line-through text-lg">
                      Rs. {formatPrice(tier.original_price_inr)}
                    </span>
                  )}
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-gray-900">
                      Rs. {formatPrice(tier.price_inr)}
                    </span>
                    <span className="text-gray-500 ml-1">{period}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">+ 18% GST</p>
                  {tier.discount_percentage > 0 && (
                    <span className="inline-block mt-2 px-2 py-1 bg-success-500/10 text-success-600 text-xs font-medium rounded">
                      Save {tier.discount_percentage}%
                    </span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check
                        size={18}
                        className="text-success-500 mr-2 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/apply/${cohortSlug}?tier=${tier.slug}`}
                  className={`w-full ${
                    isPopular ? "btn-primary" : "btn-outline"
                  } btn-md text-center block`}
                >
                  {tier.slug === "trial" ? "Start Trial" : "Apply Now"}
                </Link>
              </div>
            );
          })}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          All prices are in INR. EMI options available at checkout.
          {cohort && cohort.spots_remaining <= 20 && (
            <span className="text-warning-600 font-medium ml-2">
              Only {cohort.spots_remaining} spots left!
            </span>
          )}
        </p>
      </div>
    </section>
  );
}
