import { useNavigate, useSearchParams, Link } from "react-router";
import { LoginForm } from "~/components/auth";
import { useAuth } from "~/lib/auth";
import { useTheme } from "~/lib/theme";
import { useEffect } from "react";

export function meta() {
  return [
    { title: "Sign In - AlgoUniversity" },
    { name: "description", content: "Sign in to your AlgoUniversity account." },
  ];
}

export default function SignIn() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, isLoading } = useAuth();
  const { colorMode } = useTheme();
  const isLight = colorMode === 'light';

  const redirectTo = searchParams.get("redirect") || "/dashboard";

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate, redirectTo]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-block mb-6">
            <div className={isLight ? 'bg-zinc-900 rounded-xl px-3 py-1.5 inline-block' : ''}>
              <img src="/AlgoU_yc_white.png" alt="AlgoUniversity" className="h-9 mx-auto" />
            </div>
          </Link>
          <h1 className="text-2xl font-bold text-foreground mb-2">Welcome back</h1>
          <p className="text-sm text-muted">Sign in to continue your learning journey.</p>
        </div>

        <div className="bg-surface-1 border border-border rounded-2xl p-8">
          <LoginForm
            onSuccess={() => navigate(redirectTo, { replace: true })}
            onSwitchToSignup={() => navigate("/signup")}
          />
        </div>

        <p className="mt-6 text-center text-sm text-muted">
          <Link to="/" className="text-muted hover:text-foreground transition-colors">
            &larr; Back to home
          </Link>
        </p>
      </div>
    </div>
  );
}
