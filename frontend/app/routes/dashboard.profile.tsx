/**
 * Dashboard Profile Page
 *
 * Allows users to view and update their profile information.
 */

import type { ActionFunctionArgs, LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json } from "@remix-run/node";
import { Form, useActionData, useLoaderData, useNavigation } from "@remix-run/react";
import { Loader2, User, Mail, Phone, Calendar, CheckCircle } from "lucide-react";
import { requireAuth } from "~/lib/auth.server";
import { updateProfile, ApiError, type User as ApiUser } from "~/lib/api.server";

type ActionData = {
  success: boolean;
  message?: string;
  user?: ApiUser;
  errors?: Record<string, string>;
};

export const meta: MetaFunction = () => {
  return [{ title: "Profile - AlgoQuest" }];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const { user } = await requireAuth(request);
  return json({ user });
}

export async function action({ request }: ActionFunctionArgs) {
  const { accessToken } = await requireAuth(request);
  const formData = await request.formData();

  const fullName = formData.get("fullName") as string;
  const phone = formData.get("phone") as string;

  // Validation
  const errors: Record<string, string> = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name";
  }

  if (Object.keys(errors).length > 0) {
    return json<ActionData>({ success: false, errors }, { status: 400 });
  }

  try {
    const updatedUser = await updateProfile(accessToken, {
      full_name: fullName,
      phone: phone || undefined,
    });

    return json<ActionData>({
      success: true,
      message: "Profile updated successfully!",
      user: updatedUser,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      const data = error.data as Record<string, string | string[]> | undefined;
      if (data) {
        const apiErrors: Record<string, string> = {};
        for (const [key, messages] of Object.entries(data)) {
          const fieldKey = key === "full_name" ? "fullName" : key;
          apiErrors[fieldKey] = Array.isArray(messages) ? messages[0] : messages;
        }
        return json<ActionData>({ success: false, errors: apiErrors }, { status: 400 });
      }
      return json<ActionData>(
        { success: false, errors: { form: "Failed to update profile. Please try again." } },
        { status: 400 }
      );
    }
    throw error;
  }
}

export default function DashboardProfile() {
  const { user } = useLoaderData<typeof loader>();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();

  const isSubmitting = navigation.state === "submitting";

  // Use updated user from action if available
  const displayUser = actionData?.success && actionData?.user ? actionData.user : user;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
        <p className="mt-1 text-gray-600">
          Manage your account information and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Personal Information
            </h2>

            {actionData?.success && actionData?.message && (
              <div className="mb-6 p-4 bg-success-50 border border-success-200 rounded-lg flex items-center gap-3">
                <CheckCircle className="text-success-500 shrink-0" size={20} />
                <p className="text-success-700">{actionData.message}</p>
              </div>
            )}

            {actionData?.errors?.form && (
              <div className="mb-6 p-3 bg-error-50 text-error-700 text-sm rounded-lg">
                {actionData.errors.form}
              </div>
            )}

            <Form method="post" className="space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-gray-700"
                >
                  Full Name
                </label>
                <div className="relative mt-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    defaultValue={displayUser.full_name}
                    className={`input pl-10 ${
                      actionData?.errors?.fullName ? "input-error" : ""
                    }`}
                    placeholder="Your full name"
                  />
                </div>
                {actionData?.errors?.fullName && (
                  <p className="mt-1 text-sm text-error-500">
                    {actionData.errors.fullName}
                  </p>
                )}
              </div>

              {/* Email (read-only) */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700"
                >
                  Email Address
                </label>
                <div className="relative mt-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={displayUser.email}
                    disabled
                    className="input pl-10 bg-gray-50 text-gray-500 cursor-not-allowed"
                  />
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Email cannot be changed. Contact support if needed.
                </p>
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700"
                >
                  Phone Number
                </label>
                <div className="relative mt-1">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone size={18} className="text-gray-400" />
                  </div>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    defaultValue={displayUser.phone || ""}
                    className={`input pl-10 ${
                      actionData?.errors?.phone ? "input-error" : ""
                    }`}
                    placeholder="+91 98765 43210"
                  />
                </div>
                {actionData?.errors?.phone && (
                  <p className="mt-1 text-sm text-error-500">
                    {actionData.errors.phone}
                  </p>
                )}
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary btn-md"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin mr-2" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </button>
              </div>
            </Form>
          </div>
        </div>

        {/* Account Info Sidebar */}
        <div className="space-y-6">
          {/* Account Overview */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Account Overview
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                  <User size={18} className="text-primary-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {displayUser.full_name}
                  </p>
                  <p className="text-xs text-gray-500">{displayUser.email}</p>
                </div>
              </div>

              <hr className="border-gray-100" />

              <div className="flex items-center gap-3 text-sm">
                <Calendar size={16} className="text-gray-400" />
                <span className="text-gray-600">
                  Member since{" "}
                  {new Date(displayUser.created_at).toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>

          {/* Account Status */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Account Status
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Email verified</span>
                <span
                  className={`px-2 py-1 text-xs font-medium rounded-full ${
                    displayUser.email_verified
                      ? "bg-success-100 text-success-700"
                      : "bg-warning-100 text-warning-700"
                  }`}
                >
                  {displayUser.email_verified ? "Verified" : "Pending"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Account type</span>
                <span className="text-sm text-gray-900">Student</span>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Account Security
            </h2>
            <div className="space-y-3">
              <button
                type="button"
                className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                onClick={() => alert("Password change feature coming soon!")}
              >
                <p className="font-medium text-gray-900">Change Password</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Update your password regularly for security
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
