import type { ActionFunctionArgs, LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { json, redirect } from "@remix-run/node";
import { Form, Link, useActionData, useNavigation, useSearchParams } from "@remix-run/react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useState } from "react";
import { login, getUser } from "~/lib/auth.server";
import { ApiError } from "~/lib/api.server";

type ActionData = {
  errors: Record<string, string>;
  values: { email: string };
};

export const meta: MetaFunction = () => {
  return [
    { title: "Login - AlgoQuest" },
    { name: "description", content: "Sign in to your AlgoQuest account" },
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
  const password = formData.get("password") as string;
  const redirectTo = (formData.get("redirectTo") as string) || "/dashboard";

  const values = { email };

  // Basic validation
  const errors: Record<string, string> = {};

  if (!email || !email.includes("@")) {
    errors.email = "Please enter a valid email address";
  }

  if (!password) {
    errors.password = "Please enter your password";
  }

  if (Object.keys(errors).length > 0) {
    return json<ActionData>({ errors, values }, { status: 400 });
  }

  try {
    return await login({
      request,
      email,
      password,
      redirectTo,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 401) {
        return json<ActionData>(
          { errors: { form: "Invalid email or password" }, values },
          { status: 400 }
        );
      }
      const data = error.data as Record<string, string[]> | undefined;
      if (data?.detail) {
        return json<ActionData>(
          { errors: { form: Array.isArray(data.detail) ? data.detail[0] : data.detail }, values },
          { status: 400 }
        );
      }
      return json<ActionData>(
        { errors: { form: "Login failed. Please try again." }, values },
        { status: 400 }
      );
    }
    throw error;
  }
}

export default function Login() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);

  const isSubmitting = navigation.state === "submitting";
  const redirectTo = searchParams.get("redirectTo") || "/dashboard";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center">
          <span className="text-3xl font-bold text-primary-600">AlgoQuest</span>
        </Link>
        <h2 className="mt-6 text-center text-2xl font-bold text-gray-900">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            to={`/auth/register?redirectTo=${encodeURIComponent(redirectTo)}`}
            className="font-medium text-primary-600 hover:text-primary-500"
          >
            Create one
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

            {/* Password */}
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <Link
                  to="/auth/forgot-password"
                  className="text-sm text-primary-600 hover:text-primary-500"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative mt-1">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  className={`input pr-10 ${actionData?.errors?.password ? "input-error" : ""}`}
                  placeholder="Enter your password"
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

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary btn-md w-full"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin mr-2" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </button>
          </Form>
        </div>
      </div>
    </div>
  );
}
