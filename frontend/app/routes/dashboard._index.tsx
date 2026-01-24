/**
 * Dashboard Home Page
 *
 * Shows an overview of user's courses, recent activity, and quick actions.
 * This is a placeholder that will be expanded with actual course data.
 */

import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { BookOpen, Clock, Trophy, ArrowRight } from "lucide-react";
import { requireUser } from "~/lib/auth.server";

export const meta: MetaFunction = () => {
  return [{ title: "Dashboard - AlgoQuest" }];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const user = await requireUser(request);

  // TODO: Fetch user's enrolled courses and progress
  // For now, return placeholder data

  return json({
    user,
    stats: {
      enrolledCourses: 0,
      completedLessons: 0,
      hoursLearned: 0,
    },
    recentCourses: [] as Array<{
      id: string;
      title: string;
      progress: number;
      lastAccessed: string;
    }>,
  });
}

export default function DashboardIndex() {
  const { user, stats, recentCourses } = useLoaderData<typeof loader>();

  const firstName = user.full_name.split(" ")[0];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {firstName}!
        </h1>
        <p className="mt-1 text-gray-600">
          Track your progress and continue learning.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <BookOpen className="text-primary-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {stats.enrolledCourses}
              </p>
              <p className="text-sm text-gray-500">Enrolled Courses</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-success-100 rounded-lg flex items-center justify-center">
              <Trophy className="text-success-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {stats.completedLessons}
              </p>
              <p className="text-sm text-gray-500">Completed Lessons</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-warning-100 rounded-lg flex items-center justify-center">
              <Clock className="text-warning-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">
                {stats.hoursLearned}h
              </p>
              <p className="text-sm text-gray-500">Hours Learned</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Courses / Empty State */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">My Courses</h2>
        </div>

        {recentCourses.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {recentCourses.map((course) => (
              <Link
                key={course.id}
                to={`/dashboard/courses/${course.id}`}
                className="flex items-center gap-4 p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{course.title}</h3>
                  <p className="text-sm text-gray-500">
                    {course.progress}% complete
                  </p>
                </div>
                <ArrowRight size={18} className="text-gray-400" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen size={28} className="text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No courses yet
            </h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              You haven&apos;t enrolled in any courses. Explore our programs and start
              your learning journey today.
            </p>
            <Link
              to="/#pricing"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
            >
              Browse Courses
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link
          to="/dashboard/profile"
          className="bg-white rounded-xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all group"
        >
          <h3 className="font-semibold text-gray-900 group-hover:text-primary-600">
            Complete your profile
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Add more details to personalize your experience
          </p>
        </Link>

        <Link
          to="/dashboard/orders"
          className="bg-white rounded-xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-sm transition-all group"
        >
          <h3 className="font-semibold text-gray-900 group-hover:text-primary-600">
            View order history
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            See your past purchases and invoices
          </p>
        </Link>
      </div>
    </div>
  );
}
