import { Check, Zap, Clock, CreditCard } from "lucide-react";
import { Link } from "@remix-run/react";

/*
  PLACEHOLDER: Pricing Configuration
  These values should be fetched from the backend API (/api/cohorts/featured/)
  The pricing tiers are configured per cohort in Django admin.

  Current placeholder values:
  - Upfront: Rs. 30,000 (50% off from Rs. 60,000)
  - Monthly EMI: Rs. 15,000/month (25% off)
  - Trial: Rs. 5,000 (14 days)

  GST (18%) should be added during checkout, not displayed here.
*/
const pricingTiers = [
  {
    name: "14-Day Trial",
    slug: "trial",
    icon: Clock,
    price: "5,000",
    period: "one-time",
    description: "Try before you commit",
    features: [
      "Access to Week 1-2 content",
      "Live class recordings",
      "Community access",
      "Upgrade anytime",
    ],
    cta: "Start Trial",
    popular: false,
  },
  {
    name: "Full Program",
    slug: "upfront",
    icon: Zap,
    price: "30,000",
    originalPrice: "60,000",
    period: "one-time",
    description: "Best value - Save 50%",
    features: [
      "Complete 10-week curriculum",
      "Live mentorship sessions",
      "1:1 doubt clearing",
      "Project reviews",
      "Placement support",
      "Lifetime community access",
      "Certificate of completion",
    ],
    cta: "Apply Now",
    popular: true,
  },
  {
    name: "Monthly EMI",
    slug: "emi",
    icon: CreditCard,
    price: "15,000",
    period: "/month",
    description: "Pay as you learn",
    features: [
      "Complete 10-week curriculum",
      "Live mentorship sessions",
      "1:1 doubt clearing",
      "Project reviews",
      "Placement support",
      "Community access",
    ],
    cta: "Apply Now",
    popular: false,
  },
];

export function Pricing() {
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
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingTiers.map((tier) => (
            <div
              key={tier.slug}
              className={`card p-6 md:p-8 relative ${
                tier.popular
                  ? "ring-2 ring-primary-500 shadow-lg scale-105"
                  : ""
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-4 ${
                    tier.popular
                      ? "bg-primary-600 text-white"
                      : "bg-primary-100 text-primary-600"
                  }`}
                >
                  <tier.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {tier.name}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{tier.description}</p>
              </div>

              <div className="text-center mb-6">
                {tier.originalPrice && (
                  <span className="text-gray-400 line-through text-lg">
                    Rs. {tier.originalPrice}
                  </span>
                )}
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">
                    Rs. {tier.price}
                  </span>
                  <span className="text-gray-500 ml-1">{tier.period}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">+ 18% GST</p>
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
                to={`/apply?tier=${tier.slug}`}
                className={`w-full ${
                  tier.popular ? "btn-primary" : "btn-outline"
                } btn-md text-center block`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">
          All prices are in INR. EMI options available at checkout.
        </p>
      </div>
    </section>
  );
}
