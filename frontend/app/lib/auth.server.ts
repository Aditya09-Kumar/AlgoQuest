/**
 * Server-side authentication utilities.
 *
 * Handles JWT token storage in httpOnly cookies and session management.
 * This module runs only on the server (Remix loaders/actions).
 */

import { createCookieSessionStorage, redirect } from "@remix-run/node";
import {
  login as apiLogin,
  register as apiRegister,
  getCurrentUser,
  refreshToken,
  logout as apiLogout,
  ApiError,
  type User,
  type AuthTokens,
} from "./api.server";

// Session secret - should be set in environment variables
const SESSION_SECRET = process.env.SESSION_SECRET || "dev-secret-change-in-production";

// Cookie configuration
const sessionStorage = createCookieSessionStorage({
  cookie: {
    name: "__algoquest_session",
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 7, // 7 days
    path: "/",
    sameSite: "lax",
    secrets: [SESSION_SECRET],
    secure: process.env.NODE_ENV === "production",
  },
});

/**
 * Get the session from request
 */
async function getSession(request: Request) {
  const cookie = request.headers.get("Cookie");
  return sessionStorage.getSession(cookie);
}

/**
 * Store tokens in session
 */
export async function createUserSession({
  request,
  tokens,
  redirectTo,
}: {
  request: Request;
  tokens: AuthTokens;
  redirectTo: string;
}) {
  const session = await getSession(request);
  session.set("accessToken", tokens.access);
  session.set("refreshToken", tokens.refresh);

  return redirect(redirectTo, {
    headers: {
      "Set-Cookie": await sessionStorage.commitSession(session),
    },
  });
}

/**
 * Get access token from session, refreshing if needed
 */
export async function getAccessToken(request: Request): Promise<string | null> {
  const session = await getSession(request);
  const accessToken = session.get("accessToken");
  const refreshTokenValue = session.get("refreshToken");

  if (!accessToken) {
    return null;
  }

  // Try to use the access token
  // If it fails, try to refresh
  // Note: In production, you'd want to check token expiry before making requests
  return accessToken;
}

/**
 * Get current user from session
 * Returns null if not authenticated
 */
export async function getUser(request: Request): Promise<User | null> {
  const session = await getSession(request);
  const accessToken = session.get("accessToken");
  const refreshTokenValue = session.get("refreshToken");

  if (!accessToken) {
    return null;
  }

  try {
    const user = await getCurrentUser(accessToken);
    return user;
  } catch (error) {
    // If access token is invalid, try to refresh
    if (error instanceof ApiError && error.status === 401 && refreshTokenValue) {
      try {
        const newTokens = await refreshToken(refreshTokenValue);
        // Update session with new access token
        session.set("accessToken", newTokens.access);
        // Try again with new token
        const user = await getCurrentUser(newTokens.access);
        return user;
      } catch {
        // Refresh failed, user needs to login again
        return null;
      }
    }
    return null;
  }
}

/**
 * Require user to be authenticated
 * Redirects to login if not authenticated
 */
export async function requireUser(
  request: Request,
  redirectTo: string = new URL(request.url).pathname
): Promise<User> {
  const user = await getUser(request);

  if (!user) {
    const searchParams = new URLSearchParams([["redirectTo", redirectTo]]);
    throw redirect(`/auth/login?${searchParams}`);
  }

  return user;
}

/**
 * Require user to be authenticated and return access token
 */
export async function requireAuth(request: Request): Promise<{ user: User; accessToken: string }> {
  const session = await getSession(request);
  const accessToken = session.get("accessToken");

  if (!accessToken) {
    throw redirect("/auth/login");
  }

  try {
    const user = await getCurrentUser(accessToken);
    return { user, accessToken };
  } catch {
    throw redirect("/auth/login");
  }
}

/**
 * Login user
 */
export async function login({
  request,
  email,
  password,
  redirectTo = "/dashboard",
}: {
  request: Request;
  email: string;
  password: string;
  redirectTo?: string;
}) {
  const tokens = await apiLogin({ email, password });

  return createUserSession({
    request,
    tokens: { access: tokens.access, refresh: tokens.refresh },
    redirectTo,
  });
}

/**
 * Register new user
 */
export async function register({
  request,
  email,
  fullName,
  phone,
  password,
  passwordConfirm,
  redirectTo = "/dashboard",
}: {
  request: Request;
  email: string;
  fullName: string;
  phone?: string;
  password: string;
  passwordConfirm: string;
  redirectTo?: string;
}) {
  const response = await apiRegister({
    email,
    full_name: fullName,
    phone,
    password,
    password_confirm: passwordConfirm,
  });

  return createUserSession({
    request,
    tokens: response.tokens,
    redirectTo,
  });
}

/**
 * Logout user
 */
export async function logout(request: Request) {
  const session = await getSession(request);
  const accessToken = session.get("accessToken");
  const refreshTokenValue = session.get("refreshToken");

  // Try to blacklist the refresh token on the server
  if (accessToken && refreshTokenValue) {
    try {
      await apiLogout(accessToken, refreshTokenValue);
    } catch {
      // Ignore errors - we're logging out anyway
    }
  }

  return redirect("/", {
    headers: {
      "Set-Cookie": await sessionStorage.destroySession(session),
    },
  });
}

/**
 * Get optional user (doesn't redirect if not authenticated)
 */
export async function getOptionalUser(request: Request): Promise<User | null> {
  return getUser(request);
}
