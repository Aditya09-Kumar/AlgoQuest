/**
 * Dashboard Courses Page
 *
 * Shows user's enrolled courses and their progress.
 */

import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { BookOpen, Play, Calendar, Users, ArrowRight, Clock } from "lucide-react";
import { requireAuth } from "~/lib/auth.server";
import { getEnrollments } from "~/lib/api.server";

export const meta: MetaFunction = () => {
  return [{ title: "My Courses - AlgoQuest" }];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const { user, accessToken } = await requireAuth(request);

  const enrollmentsResponse = await getEnrollments(accessToken);

  return json({
    user,
    enrollments: enrollmentsResponse.results,
  });
}

export default function DashboardCourses() {
  const { enrollments } = useLoaderData<typeof loader>();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="mt-1 text-gray-600">
          Access your enrolled courses and track your progress.
        </p>
      </div>

      {enrollments.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {enrollments.map((enrollment) => {
            const cohort = enrollment.cohort;
            const startDate = new Date(cohort.start_date);
            const isStarted = startDate <= new Date();
            const daysUntilStart = Math.ceil(
              (startDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24)
            );

            return (
              <div
                key={enrollment.id}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Course Header */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center shrink-0">
                        <BookOpen className="text-primary-600" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {cohort.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                          {cohort.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full ${
                        enrollment.status === "active"
                          ? "bg-success-100 text-success-700"
                          : enrollment.status === "completed"
                          ? "bg-primary-100 text-primary-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {enrollment.status_display}
                    </span>
                    {!isStarted && daysUntilStart > 0 && (
                      <span className="text-sm text-warning-600 flex items-center gap-1">
                        <Clock size={14} />
                        Starts in {daysUntilStart} day{daysUntilStart !== 1 ? "s" : ""}
                      </span>
                    )}
                  </div>

                  {/* Course Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>
                        {startDate.toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    {cohort.end_date && (
                      <div className="flex items-center gap-1">
                        <span>to</span>
                        <span>
                          {new Date(cohort.end_date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{cohort.current_enrollments} enrolled</span>
                    </div>
                  </div>

                  {/* Progress Bar (placeholder) */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-gray-900">0%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-600 rounded-full transition-all"
                        style={{ width: "0%" }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Course content will be available when the cohort starts
                    </p>
                  </div>
                </div>

                {/* Action */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  {isStarted ? (
                    <Link
                      to={`/dashboard/courses/${enrollment.id}`}
                      className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <Play size={16} />
                      Continue Learning
                    </Link>
                  ) : (
                    <div className="text-center">
                      <p className="text-sm text-gray-600">
                        Course content will be available on{" "}
                        <span className="font-medium">
                          {startDate.toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                          })}
                        </span>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen size={28} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No courses yet
          </h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            You haven&apos;t enrolled in any courses yet. Browse our programs and
            start your AI journey today!
          </p>
          <Link
            to="/#pricing"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
          >
            Explore Courses
            <ArrowRight size={16} />
          </Link>
        </div>
      )}

      {/* Enrolled Info */}
      {enrollments.length > 0 && (
        <div className="bg-primary-50 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-2">
            Need help getting started?
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Check your email for onboarding instructions, or join our Discord
            community to connect with mentors and fellow learners.
          </p>
          <a
            href="mailto:support@algoquest.com"
            className="text-sm text-primary-600 font-medium hover:underline"
          >
            Contact support
          </a>
        </div>
      )}
    </div>
  );
}
