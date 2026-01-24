/**
 * Dashboard Courses Page
 *
 * Shows user's enrolled courses and their progress.
 * This is a placeholder that will be connected to the cohorts/enrollments API.
 */

import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { BookOpen, Play, Clock, Trophy, ArrowRight } from "lucide-react";
import { requireUser } from "~/lib/auth.server";

export const meta: MetaFunction = () => {
  return [{ title: "My Courses - AlgoQuest" }];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const user = await requireUser(request);

  // TODO: Fetch user's enrolled courses from API
  // For now, return empty array

  return json({
    user,
    courses: [] as Array<{
      id: string;
      cohort_name: string;
      tier_name: string;
      progress: number;
      total_lessons: number;
      completed_lessons: number;
      last_accessed: string | null;
    }>,
  });
}

export default function DashboardCourses() {
  const { courses } = useLoaderData<typeof loader>();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="mt-1 text-gray-600">
          Access your enrolled courses and track your progress.
        </p>
      </div>

      {courses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Course Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {course.cohort_name}
                    </h3>
                    <p className="text-sm text-gray-500">{course.tier_name}</p>
                  </div>
                  <span className="px-2 py-1 text-xs font-medium bg-primary-100 text-primary-700 rounded-full">
                    Active
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Progress</span>
                    <span className="font-medium text-gray-900">
                      {course.progress}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-600 rounded-full transition-all"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <BookOpen size={14} />
                    <span>
                      {course.completed_lessons}/{course.total_lessons} lessons
                    </span>
                  </div>
                  {course.last_accessed && (
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>
                        Last accessed{" "}
                        {new Date(course.last_accessed).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action */}
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <Link
                  to={`/dashboard/courses/${course.id}`}
                  className="flex items-center justify-center gap-2 w-full py-2 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <Play size={16} />
                  Continue Learning
                </Link>
              </div>
            </div>
          ))}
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

      {/* Achievements Section (placeholder) */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Trophy size={20} className="text-warning-500" />
          <h2 className="text-lg font-semibold text-gray-900">Achievements</h2>
        </div>
        <p className="text-gray-500 text-sm">
          Complete courses and challenges to unlock achievements. Your progress
          will be displayed here.
        </p>
      </div>
    </div>
  );
}
