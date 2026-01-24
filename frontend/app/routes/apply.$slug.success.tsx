/**
 * Payment Success Page
 *
 * Shown after a successful payment. Confirms enrollment and
 * provides next steps for the user.
 */

import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import {
  CheckCircle,
  ArrowRight,
  BookOpen,
  Calendar,
  Mail,
  PartyPopper,
} from "lucide-react";
import { getCohortBySlug } from "~/lib/api.server";
import { requireUser } from "~/lib/auth.server";

export const meta: MetaFunction = () => {
  return [
    { title: "Payment Successful - AlgoQuest" },
    { name: "description", content: "Your enrollment is confirmed!" },
  ];
};

export async function loader({ request, params }: LoaderFunctionArgs) {
  const user = await requireUser(request);

  const { slug } = params;
  if (!slug) {
    throw new Response("Not Found", { status: 404 });
  }

  const cohort = await getCohortBySlug(slug);
  if (!cohort) {
    throw new Response("Cohort not found", { status: 404 });
  }

  return json({ cohort, user });
}

export default function PaymentSuccess() {
  const { cohort, user } = useLoaderData<typeof loader>();

  const firstName = user.full_name.split(" ")[0];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      <main className="container-custom py-12 lg:py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="relative inline-flex items-center justify-center mb-8">
            <div className="absolute w-32 h-32 bg-success-100 rounded-full animate-ping opacity-20" />
            <div className="relative w-24 h-24 bg-success-100 rounded-full flex items-center justify-center">
              <CheckCircle className="text-success-600" size={48} />
            </div>
          </div>

          {/* Heading */}
          <div className="flex items-center justify-center gap-2 mb-4">
            <PartyPopper className="text-warning-500" size={28} />
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Welcome to AlgoQuest!
            </h1>
            <PartyPopper className="text-warning-500 scale-x-[-1]" size={28} />
          </div>

          <p className="text-xl text-gray-600 mb-8">
            Congratulations, {firstName}! Your enrollment is confirmed.
          </p>

          {/* Confirmation Card */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 mb-8 text-left">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Enrollment Details
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <BookOpen className="text-primary-600 mt-0.5" size={20} />
                <div>
                  <p className="font-medium text-gray-900">{cohort.name}</p>
                  <p className="text-sm text-gray-500">Program</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="text-primary-600 mt-0.5" size={20} />
                <div>
                  <p className="font-medium text-gray-900">
                    {new Date(cohort.start_date).toLocaleDateString("en-IN", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <p className="text-sm text-gray-500">Start Date</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="text-primary-600 mt-0.5" size={20} />
                <div>
                  <p className="font-medium text-gray-900">{user.email}</p>
                  <p className="text-sm text-gray-500">
                    Confirmation sent to this email
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-primary-50 rounded-2xl p-8 mb-8 text-left">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              What&apos;s Next?
            </h2>

            <ol className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  1
                </span>
                <div>
                  <p className="font-medium text-gray-900">
                    Check your email
                  </p>
                  <p className="text-sm text-gray-600">
                    We&apos;ve sent you a confirmation email with important details
                    about your enrollment.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  2
                </span>
                <div>
                  <p className="font-medium text-gray-900">
                    Join the community
                  </p>
                  <p className="text-sm text-gray-600">
                    You&apos;ll receive an invite to our Discord server where you
                    can connect with mentors and fellow learners.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-medium">
                  3
                </span>
                <div>
                  <p className="font-medium text-gray-900">
                    Prepare for the program
                  </p>
                  <p className="text-sm text-gray-600">
                    Access pre-course materials in your dashboard to get a head
                    start before the cohort begins.
                  </p>
                </div>
              </li>
            </ol>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/dashboard/courses"
              className="w-full sm:w-auto btn-primary btn-lg flex items-center justify-center gap-2"
            >
              Go to My Courses
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
            >
              View Dashboard
            </Link>
          </div>

          {/* Support Note */}
          <p className="mt-8 text-sm text-gray-500">
            Need help? Contact us at{" "}
            <a
              href="mailto:support@algoquest.com"
              className="text-primary-600 hover:underline"
            >
              support@algoquest.com
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
