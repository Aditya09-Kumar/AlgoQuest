/**
 * Dashboard Home Page
 *
 * Shows an overview of user's courses, recent activity, and quick actions.
 */

import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { BookOpen, Clock, Trophy, ArrowRight, Calendar, Play } from "lucide-react";
import { requireAuth } from "~/lib/auth.server";
import { getEnrollments, getOrders } from "~/lib/api.server";

export const meta: MetaFunction = () => {
  return [{ title: "Dashboard - AlgoQuest" }];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const { user, accessToken } = await requireAuth(request);

  // Fetch enrollments and orders in parallel
  const [enrollmentsResponse, ordersResponse] = await Promise.all([
    getEnrollments(accessToken),
    getOrders(accessToken),
  ]);

  const enrollments = enrollmentsResponse.results;
  const orders = ordersResponse.results;

  // Calculate stats
  const stats = {
    enrolledCourses: enrollments.length,
    completedLessons: 0, // TODO: Track lesson progress
    hoursLearned: 0, // TODO: Track time spent
    totalPaid: orders
      .filter((o) => o.status === "paid")
      .reduce((sum, o) => sum + o.amount, 0),
  };

  return json({
    user,
    stats,
    enrollments,
    recentOrders: orders.slice(0, 3),
  });
}

export default function DashboardIndex() {
  const { user, stats, enrollments, recentOrders } = useLoaderData<typeof loader>();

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

      {/* Enrolled Courses */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">My Courses</h2>
          {enrollments.length > 0 && (
            <Link
              to="/dashboard/courses"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View all
            </Link>
          )}
        </div>

        {enrollments.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {enrollments.slice(0, 3).map((enrollment) => (
              <div
                key={enrollment.id}
                className="flex items-center gap-4 p-6 hover:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="text-primary-600" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 truncate">
                    {enrollment.cohort.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      Starts{" "}
                      {new Date(enrollment.cohort.start_date).toLocaleDateString(
                        "en-IN",
                        { day: "numeric", month: "short" }
                      )}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        enrollment.status === "active"
                          ? "bg-success-100 text-success-700"
                          : enrollment.status === "completed"
                          ? "bg-primary-100 text-primary-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {enrollment.status_display}
                    </span>
                  </div>
                </div>
                <Link
                  to={`/dashboard/courses/${enrollment.id}`}
                  className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <Play size={14} />
                  Continue
                </Link>
              </div>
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

      {/* Recent Orders */}
      {recentOrders.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
            <Link
              to="/dashboard/orders"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              View all
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="font-medium text-gray-900">{order.cohort_name}</p>
                  <p className="text-sm text-gray-500">{order.pricing_tier_name}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                      maximumFractionDigits: 0,
                    }).format(order.amount / 100)}
                  </p>
                  <span
                    className={`text-xs font-medium ${
                      order.status === "paid"
                        ? "text-success-600"
                        : order.status === "pending" || order.status === "created"
                        ? "text-warning-600"
                        : "text-gray-500"
                    }`}
                  >
                    {order.status_display}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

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
