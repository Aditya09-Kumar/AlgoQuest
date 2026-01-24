import type { ActionFunctionArgs, LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, Link, useActionData, useNavigation, useSearchParams } from "@remix-run/react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { register, getUser } from "~/lib/auth.server";
import { ApiError } from "~/lib/api.server";

type ActionData = {
  errors: Record<string, string>;
  values: { email: string; fullName: string; phone: string };
};

export const meta: MetaFunction = () => {
  return [
    { title: "Register - AlgoQuest" },
    { name: "description", content: "Create your AlgoQuest account" },
  ];
};

export async function loader({ request }: LoaderFunctionArgs) {
  // Redirect if already logged in
  const user = await getUser(request);
  if (user) {
    return redirect("/dashboard");
  }
  return json({});
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const email = (formData.get("email") as string) || "";
  const fullName = (formData.get("fullName") as string) || "";
  const phone = (formData.get("phone") as string) || "";
  const password = formData.get("password") as string;
  const passwordConfirm = formData.get("passwordConfirm") as string;
  const redirectTo = (formData.get("redirectTo") as string) || "/dashboard";

  const values = { email, fullName, phone };

  // Basic validation
  const errors: Record<string, string> = {};

  if (!email || !email.includes("@")) {
    errors.email = "Please enter a valid email address";
  }

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name";
  }

  if (!password || password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  }

  if (password !== passwordConfirm) {
    errors.passwordConfirm = "Passwords do not match";
  }

  if (Object.keys(errors).length > 0) {
    return json<ActionData>({ errors, values }, { status: 400 });
  }

  try {
    return await register({
      request,
      email,
      fullName,
      phone: phone || undefined,
      password,
      passwordConfirm,
      redirectTo,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      // Handle API errors
      const data = error.data as Record<string, string[]> | undefined;
      if (data) {
        // Convert API errors to our format
        const apiErrors: Record<string, string> = {};
        for (const [key, messages] of Object.entries(data)) {
          const fieldKey = key === "full_name" ? "fullName" : key;
          apiErrors[fieldKey] = Array.isArray(messages) ? messages[0] : messages;
        }
        return json<ActionData>({ errors: apiErrors, values }, { status: 400 });
      }
      return json<ActionData>(
        { errors: { form: "Registration failed. Please try again." }, values },
        { status: 400 }
      );
    }
    throw error;
  }
}

export default function Register() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const isSubmitting = navigation.state === "submitting";
  const redirectTo = searchParams.get("redirectTo") || "/dashboard";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center">
          <span className="text-3xl font-bold text-primary-600">AlgoQuest</span>
        </Link>
        <h2 className="mt-6 text-center text-2xl font-bold text-gray-900">
          Create your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link
            to={`/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`}
            className="font-medium text-primary-600 hover:text-primary-500"
          >
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm rounded-lg sm:px-10 border border-gray-100">
          <Form method="post" className="space-y-5">
            <input type="hidden" name="redirectTo" value={redirectTo} />

            {actionData?.errors?.form && (
              <div className="bg-error-500/10 text-error-600 text-sm p-3 rounded-lg">
                {actionData.errors.form}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                defaultValue={actionData?.values?.fullName}
                className={`input mt-1 ${actionData?.errors?.fullName ? "input-error" : ""}`}
                placeholder="John Doe"
              />
              {actionData?.errors?.fullName && (
                <p className="mt-1 text-sm text-error-500">{actionData.errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={actionData?.values?.email}
                className={`input mt-1 ${actionData?.errors?.email ? "input-error" : ""}`}
                placeholder="you@example.com"
              />
              {actionData?.errors?.email && (
                <p className="mt-1 text-sm text-error-500">{actionData.errors.email}</p>
              )}
            </div>

            {/* Phone (optional) */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                Phone Number <span className="text-gray-400">(optional)</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                defaultValue={actionData?.values?.phone}
                className="input mt-1"
                placeholder="+91 98765 43210"
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative mt-1">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className={`input pr-10 ${actionData?.errors?.password ? "input-error" : ""}`}
                  placeholder="Minimum 8 characters"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {actionData?.errors?.password && (
                <p className="mt-1 text-sm text-error-500">{actionData.errors.password}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="passwordConfirm" className="block text-sm font-medium text-gray-700">
                Confirm Password
              </label>
              <div className="relative mt-1">
                <input
                  id="passwordConfirm"
                  name="passwordConfirm"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  className={`input pr-10 ${actionData?.errors?.passwordConfirm ? "input-error" : ""}`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {actionData?.errors?.passwordConfirm && (
                <p className="mt-1 text-sm text-error-500">{actionData.errors.passwordConfirm}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary btn-md w-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin mr-2" />
                  Creating account...
                </>
              ) : (
                "Create account"
              )}
            </button>
          </Form>

          <p className="mt-6 text-xs text-center text-gray-500">
            By creating an account, you agree to our{" "}
            <Link to="/terms" className="text-primary-600 hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-primary-600 hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
