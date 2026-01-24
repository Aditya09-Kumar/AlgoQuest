/**
 * Apply to Cohort Page
 *
 * Allows users to apply to a cohort by selecting a pricing tier
 * and filling out an application form.
 */

import type { ActionFunctionArgs, LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, Link, useActionData, useLoaderData, useNavigation } from "@remix-run/react";
import {
  ArrowLeft,
  Check,
  Clock,
  Loader2,
  Users,
  Calendar,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  CreditCard,
} from "lucide-react";
import { useState } from "react";
import {
  getCohortBySlug,
  createApplication,
  getApplicationForCohort,
  ApiError,
  type PricingTier,
  type Application,
} from "~/lib/api.server";
import { requireAuth } from "~/lib/auth.server";

export const meta: MetaFunction<typeof loader> = ({ data }) => {
  if (!data?.cohort) {
    return [{ title: "Apply - AlgoQuest" }];
  }
  return [
    { title: `Apply to ${data.cohort.name} - AlgoQuest` },
    { name: "description", content: `Apply to join ${data.cohort.name}` },
  ];
};

export async function loader({ request, params }: LoaderFunctionArgs) {
  // Require authentication
  const { user, accessToken } = await requireAuth(request);

  const { slug } = params;
  if (!slug) {
    throw new Response("Not Found", { status: 404 });
  }

  const cohort = await getCohortBySlug(slug);
  if (!cohort) {
    throw new Response("Cohort not found", { status: 404 });
  }

  // Check if user already has an application for this cohort
  const existingApplication = await getApplicationForCohort(accessToken, slug);

  // Get pre-selected tier from URL
  const url = new URL(request.url);
  const preselectedTier = url.searchParams.get("tier") || "";

  return json({ cohort, user, preselectedTier, existingApplication });
}

type ActionData = {
  errors: Record<string, string>;
  values: {
    pricingTierSlug: string;
    experienceLevel: string;
    currentOccupation: string;
    motivation: string;
  };
};

export async function action({ request, params }: ActionFunctionArgs) {
  const { accessToken } = await requireAuth(request);

  const { slug } = params;

  const formData = await request.formData();
  const pricingTierSlug = formData.get("pricing_tier") as string || "";
  const experienceLevel = formData.get("experience_level") as string || "";
  const currentOccupation = formData.get("current_occupation") as string || "";
  const motivation = formData.get("motivation") as string || "";

  const values = { pricingTierSlug, experienceLevel, currentOccupation, motivation };

  if (!slug) {
    return json<ActionData>({ errors: { form: "Invalid cohort" }, values }, { status: 400 });
  }

  // Validation
  const errors: Record<string, string> = {};

  if (!pricingTierSlug) {
    errors.pricing_tier = "Please select a pricing plan";
  }

  if (!experienceLevel) {
    errors.experience_level = "Please select your experience level";
  }

  if (!currentOccupation || currentOccupation.length < 2) {
    errors.current_occupation = "Please enter your current occupation";
  }

  if (!motivation || motivation.length < 20) {
    errors.motivation = "Please tell us why you want to join (at least 20 characters)";
  }

  if (Object.keys(errors).length > 0) {
    return json<ActionData>({ errors, values }, { status: 400 });
  }

  try {
    const application = await createApplication(accessToken, {
      cohort_slug: slug,
      pricing_tier_slug: pricingTierSlug,
      experience_level: experienceLevel,
      current_occupation: currentOccupation,
      motivation,
    });

    // Redirect to payment page with application ID
    return redirect(`/apply/${slug}/payment?application=${application.id}`);
  } catch (error) {
    if (error instanceof ApiError) {
      const data = error.data as Record<string, string | string[]> | undefined;

      // Handle specific API errors
      if (data?.detail) {
        const detail = Array.isArray(data.detail) ? data.detail[0] : data.detail;
        return json<ActionData>({ errors: { form: detail }, values }, { status: 400 });
      }

      // Handle field-specific errors
      if (data) {
        const apiErrors: Record<string, string> = {};
        for (const [key, messages] of Object.entries(data)) {
          apiErrors[key] = Array.isArray(messages) ? messages[0] : messages;
        }
        return json<ActionData>({ errors: apiErrors, values }, { status: 400 });
      }

      return json<ActionData>(
        { errors: { form: "Application submission failed. Please try again." }, values },
        { status: 400 }
      );
    }
    throw error;
  }
}

const experienceLevels = [
  { value: "student", label: "College Student" },
  { value: "0-2yr", label: "0-2 Years Experience" },
  { value: "2-5yr", label: "2-5 Years Experience" },
  { value: "5+yr", label: "5+ Years Experience" },
];

function formatPrice(paise: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(paise / 100);
}

function ExistingApplicationBanner({
  application,
  cohortSlug,
}: {
  application: Application;
  cohortSlug: string;
}) {
  const status = application.status;

  // If pending payment, show continue to payment button
  if (status === "pending") {
    return (
      <div className="bg-warning-50 border border-warning-200 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-warning-100 rounded-full flex items-center justify-center shrink-0">
            <CreditCard className="text-warning-600" size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Complete Your Payment
            </h2>
            <p className="text-gray-600 mb-4">
              You have an existing application for this cohort. Complete your payment to
              secure your spot.
            </p>
            <div className="text-sm text-gray-500 mb-4">
              <p>
                <span className="font-medium">Plan:</span>{" "}
                {application.pricing_tier.name}
              </p>
              <p>
                <span className="font-medium">Amount:</span>{" "}
                {formatPrice(application.pricing_tier.price)}
              </p>
            </div>
            <Link
              to={`/apply/${cohortSlug}/payment?application=${application.id}`}
              className="btn-primary btn-md inline-flex items-center gap-2"
            >
              Continue to Payment
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // If approved/enrolled, show success message
  if (status === "approved") {
    return (
      <div className="bg-success-50 border border-success-200 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center shrink-0">
            <CheckCircle className="text-success-600" size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              You&apos;re Already Enrolled!
            </h2>
            <p className="text-gray-600 mb-4">
              Great news! You have already successfully enrolled in this cohort.
              Access your course content from your dashboard.
            </p>
            <Link
              to="/dashboard/courses"
              className="btn-primary btn-md inline-flex items-center gap-2"
            >
              Go to My Courses
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // For rejected or other statuses
  return (
    <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
          <AlertCircle className="text-gray-600" size={24} />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">
            Application Status: {application.status_display}
          </h2>
          <p className="text-gray-600 mb-4">
            Your application is currently being processed. Please contact support if
            you have any questions.
          </p>
          <a
            href="mailto:support@algoquest.com"
            className="text-primary-600 font-medium hover:underline"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}

function PricingCard({
  tier,
  selected,
  onSelect,
}: {
  tier: PricingTier;
  selected: boolean;
  onSelect: () => void;
}) {
  const isPopular = tier.slug === "upfront";

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`
        relative text-left p-6 rounded-xl border-2 transition-all
        ${
          selected
            ? "border-primary-500 bg-primary-50 ring-2 ring-primary-200"
            : "border-gray-200 hover:border-gray-300 bg-white"
        }
      `}
    >
      {isPopular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary-600 text-white text-xs font-medium rounded-full">
          Most Popular
        </span>
      )}

      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-gray-900">{tier.name}</h3>
          <p className="text-sm text-gray-500">{tier.description}</p>
        </div>
        <div
          className={`
            w-5 h-5 rounded-full border-2 flex items-center justify-center
            ${selected ? "border-primary-500 bg-primary-500" : "border-gray-300"}
          `}
        >
          {selected && <Check size={12} className="text-white" />}
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-gray-900">
            {formatPrice(tier.price)}
          </span>
          {tier.original_price && tier.original_price > tier.price && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(tier.original_price)}
            </span>
          )}
        </div>
        {tier.discount_percentage > 0 && (
          <span className="text-sm text-success-600 font-medium">
            Save {tier.discount_percentage}%
          </span>
        )}
      </div>

      <ul className="space-y-2">
        {tier.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
            <Check size={16} className="text-success-500 mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {tier.duration_days && (
        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-500">
          <Clock size={14} />
          <span>{tier.duration_days} days access</span>
        </div>
      )}
    </button>
  );
}

export default function ApplyToCohort() {
  const { cohort, preselectedTier, existingApplication } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [selectedTier, setSelectedTier] = useState<string>(
    actionData?.values?.pricingTierSlug || preselectedTier || ""
  );

  const isSubmitting = navigation.state === "submitting";
  const pricingTiers = cohort.pricing_tiers || [];

  // Sort tiers by display_order
  const sortedTiers = [...pricingTiers].sort(
    (a, b) => a.display_order - b.display_order
  );

  // Check if user has an existing application
  const hasExistingApplication = existingApplication !== null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container-custom py-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft size={18} />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="container-custom py-8 lg:py-12">
        {/* Cohort Info */}
        <div className="max-w-3xl mx-auto mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            {hasExistingApplication ? cohort.name : `Apply to ${cohort.name}`}
          </h1>
          <p className="text-gray-600 mb-4">{cohort.description}</p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>
                Starts{" "}
                {new Date(cohort.start_date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Users size={16} />
              <span>
                {cohort.spots_remaining} spots remaining of {cohort.max_enrollments}
              </span>
            </div>
          </div>
        </div>

        {/* Show existing application status or application form */}
        {hasExistingApplication ? (
          <div className="max-w-3xl mx-auto">
            <ExistingApplicationBanner
              application={existingApplication as Application}
              cohortSlug={cohort.slug}
            />
          </div>
        ) : (
        <Form method="post" className="max-w-3xl mx-auto">
          {/* Form Error */}
          {actionData?.errors?.form && (
            <div className="mb-6 p-4 bg-error-50 border border-error-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="text-error-500 shrink-0 mt-0.5" size={18} />
              <p className="text-error-700">{actionData.errors.form}</p>
            </div>
          )}

          {/* Step 1: Select Pricing */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Step 1: Select Your Plan
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Choose the pricing plan that works best for you
            </p>

            {actionData?.errors?.pricing_tier && (
              <p className="text-sm text-error-500 mb-4">
                {actionData.errors.pricing_tier}
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {sortedTiers.map((tier) => (
                <PricingCard
                  key={tier.id}
                  tier={tier}
                  selected={selectedTier === tier.slug}
                  onSelect={() => setSelectedTier(tier.slug)}
                />
              ))}
            </div>

            <input type="hidden" name="pricing_tier" value={selectedTier} />
          </div>

          {/* Step 2: Application Form */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              Step 2: Tell Us About Yourself
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Help us understand your background and goals
            </p>

            <div className="space-y-5">
              {/* Experience Level */}
              <div>
                <label
                  htmlFor="experience_level"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Experience Level
                </label>
                <select
                  id="experience_level"
                  name="experience_level"
                  defaultValue={actionData?.values?.experienceLevel || ""}
                  className={`input ${
                    actionData?.errors?.experience_level ? "input-error" : ""
                  }`}
                >
                  <option value="">Select your experience level</option>
                  {experienceLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
                {actionData?.errors?.experience_level && (
                  <p className="mt-1 text-sm text-error-500">
                    {actionData.errors.experience_level}
                  </p>
                )}
              </div>

              {/* Current Occupation */}
              <div>
                <label
                  htmlFor="current_occupation"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Current Occupation
                </label>
                <input
                  type="text"
                  id="current_occupation"
                  name="current_occupation"
                  defaultValue={actionData?.values?.currentOccupation || ""}
                  placeholder="e.g., Software Engineer at Google, CS Student at IIT Delhi"
                  className={`input ${
                    actionData?.errors?.current_occupation ? "input-error" : ""
                  }`}
                />
                {actionData?.errors?.current_occupation && (
                  <p className="mt-1 text-sm text-error-500">
                    {actionData.errors.current_occupation}
                  </p>
                )}
              </div>

              {/* Motivation */}
              <div>
                <label
                  htmlFor="motivation"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Why do you want to join this program?
                </label>
                <textarea
                  id="motivation"
                  name="motivation"
                  rows={4}
                  defaultValue={actionData?.values?.motivation || ""}
                  placeholder="Tell us about your goals and what you hope to achieve..."
                  className={`input ${
                    actionData?.errors?.motivation ? "input-error" : ""
                  }`}
                />
                {actionData?.errors?.motivation && (
                  <p className="mt-1 text-sm text-error-500">
                    {actionData.errors.motivation}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              By applying, you agree to our{" "}
              <Link to="/terms" className="text-primary-600 hover:underline">
                Terms of Service
              </Link>
            </p>
            <button
              type="submit"
              disabled={isSubmitting || !selectedTier}
              className="btn-primary btn-lg"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin mr-2" />
                  Submitting...
                </>
              ) : (
                "Continue to Payment"
              )}
            </button>
          </div>
        </Form>
        )}
      </main>
    </div>
  );
}
