/**
 * Server-side API client for Django backend.
 *
 * This module handles all communication with the Django REST API.
 * It runs only on the server (Remix loaders/actions) to keep API
 * URLs and tokens secure.
 */

const API_BASE_URL = process.env.API_URL || "http://localhost:8000";

/**
 * Custom error class for API errors
 */
export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public data?: unknown
  ) {
    super(`API Error: ${status} ${statusText}`);
    this.name = "ApiError";
  }
}

/**
 * Type definitions for API responses
 */
export interface User {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  avatar_url: string;
  email_verified: boolean;
  created_at: string;
}

export interface PricingTier {
  id: string;
  name: string;
  slug: "trial" | "upfront" | "emi";
  description: string;
  price: number;
  price_inr: number;
  original_price: number | null;
  original_price_inr: number | null;
  discount_percentage: number;
  features: string[];
  duration_days: number | null;
  is_active: boolean;
  display_order: number;
}

// Landing Page Content Types
export interface HeroStat {
  id: string;
  value: string;
  label: string;
  display_order: number;
}

export interface PainPoint {
  id: string;
  title: string;
  description: string;
  display_order: number;
}

export interface Transformation {
  id: string;
  before: string;
  after: string;
  display_order: number;
}

export interface Inclusion {
  id: string;
  title: string;
  description: string;
  icon: string;
  display_order: number;
}

export interface CurriculumModule {
  id: string;
  week: string;
  title: string;
  topics: string[];
  project: string;
  display_order: number;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  display_order: number;
}

export interface Instructor {
  id: string;
  name: string;
  title: string;
  bio: string;
  photo_url: string;
  linkedin_url: string;
  credentials: string[];
}

export interface LandingPageContent {
  id: string;
  hero_headline: string;
  hero_subheadline: string;
  video_url: string;
  video_thumbnail: string;
  refund_policy: string;
  stats: HeroStat[];
  pain_points: PainPoint[];
  transformations: Transformation[];
  inclusions: Inclusion[];
  curriculum_modules: CurriculumModule[];
  faqs: FAQ[];
  instructor: Instructor | null;
}

export interface Cohort {
  id: string;
  name: string;
  slug: string;
  description: string;
  start_date: string;
  end_date: string | null;
  max_enrollments: number;
  current_enrollments: number;
  spots_remaining: number;
  is_full: boolean;
  is_active: boolean;
  is_featured: boolean;
  pricing_tiers?: PricingTier[];
  landing_content?: LandingPageContent;
}

export interface Application {
  id: string;
  cohort: Cohort;
  pricing_tier: PricingTier;
  experience_level: string;
  experience_level_display: string;
  current_occupation: string;
  motivation: string;
  status: string;
  status_display: string;
  created_at: string;
}

export interface Order {
  id: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  amount: number;
  amount_inr: number;
  currency: string;
  status: string;
  status_display: string;
  payment_method: string;
  cohort_name: string;
  pricing_tier_name: string;
  created_at: string;
  paid_at: string | null;
}

export interface Enrollment {
  id: string;
  user: User;
  cohort: Cohort;
  order?: Order;
  status: string;
  status_display: string;
  enrolled_at: string;
  completed_at: string | null;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
}

export interface RegisterResponse {
  user: User;
  tokens: AuthTokens;
}

/**
 * Base fetch wrapper with error handling
 */
async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let data;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    throw new ApiError(response.status, response.statusText, data);
  }

  // Handle 204 No Content
  if (response.status === 204) {
    return null as T;
  }

  return response.json();
}

/**
 * Authenticated fetch wrapper
 */
async function authFetch<T>(
  endpoint: string,
  accessToken: string,
  options: RequestInit = {}
): Promise<T> {
  return apiFetch<T>(endpoint, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

// ============================================
// Public API (no auth required)
// ============================================

/**
 * Get list of active cohorts
 */
export async function getCohorts(): Promise<Cohort[]> {
  return apiFetch<Cohort[]>("/api/cohorts/");
}

/**
 * Get all featured cohorts with pricing tiers
 */
export async function getFeaturedCohorts(): Promise<Cohort[]> {
  const cohorts = await apiFetch<Cohort[]>("/api/cohorts/");
  return cohorts.filter((c) => c.is_featured && c.is_active);
}

/**
 * Get featured cohort with pricing tiers
 */
export async function getFeaturedCohort(): Promise<Cohort | null> {
  try {
    return await apiFetch<Cohort>("/api/cohorts/featured/");
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

/**
 * Get cohort by slug with pricing tiers
 */
export async function getCohortBySlug(slug: string): Promise<Cohort | null> {
  try {
    return await apiFetch<Cohort>(`/api/cohorts/${slug}/`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

// ============================================
// Auth API
// ============================================

/**
 * Register a new user
 */
export async function register(data: {
  email: string;
  full_name: string;
  phone?: string;
  password: string;
  password_confirm: string;
}): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>("/api/auth/register/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Login user
 */
export async function login(data: {
  email: string;
  password: string;
}): Promise<LoginResponse> {
  return apiFetch<LoginResponse>("/api/auth/login/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Refresh access token
 */
export async function refreshToken(refresh: string): Promise<{ access: string }> {
  return apiFetch<{ access: string }>("/api/auth/refresh/", {
    method: "POST",
    body: JSON.stringify({ refresh }),
  });
}

/**
 * Logout user (blacklist refresh token)
 */
export async function logout(
  accessToken: string,
  refreshToken: string
): Promise<void> {
  await authFetch("/api/auth/logout/", accessToken, {
    method: "POST",
    body: JSON.stringify({ refresh: refreshToken }),
  });
}

/**
 * Get current user profile
 */
export async function getCurrentUser(accessToken: string): Promise<User> {
  return authFetch<User>("/api/auth/me/", accessToken);
}

/**
 * Update user profile
 */
export async function updateProfile(
  accessToken: string,
  data: Partial<Pick<User, "full_name" | "phone" | "avatar_url">>
): Promise<User> {
  return authFetch<User>("/api/auth/me/", accessToken, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// ============================================
// Applications API (auth required)
// ============================================

/**
 * Get user's applications
 */
export async function getApplications(accessToken: string): Promise<Application[]> {
  return authFetch<Application[]>("/api/applications/", accessToken);
}

/**
 * Get user's application for a specific cohort
 */
export async function getApplicationForCohort(
  accessToken: string,
  cohortSlug: string
): Promise<Application | null> {
  const applications = await authFetch<Application[]>("/api/applications/", accessToken);
  return applications.find((app) => app.cohort.slug === cohortSlug) || null;
}

/**
 * Get a single application by ID
 */
export async function getApplication(
  accessToken: string,
  applicationId: string
): Promise<Application | null> {
  try {
    return await authFetch<Application>(`/api/applications/${applicationId}/`, accessToken);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

/**
 * Create a new application
 */
export async function createApplication(
  accessToken: string,
  data: {
    cohort_slug: string;
    pricing_tier_slug: string;
    experience_level: string;
    current_occupation: string;
    motivation: string;
  }
): Promise<Application> {
  return authFetch<Application>("/api/applications/", accessToken, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Paginated response wrapper
 */
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

/**
 * Get user's enrollments
 */
export async function getEnrollments(accessToken: string): Promise<PaginatedResponse<Enrollment>> {
  return authFetch<PaginatedResponse<Enrollment>>("/api/applications/enrollments/", accessToken);
}

// ============================================
// Payments API (auth required)
// ============================================

/**
 * Create a Razorpay order
 */
export async function createOrder(
  accessToken: string,
  applicationId: string
): Promise<{
  order_id: string;
  amount: number;
  currency: string;
  key_id: string;
  is_demo: boolean;
}> {
  return authFetch("/api/payments/create-order/", accessToken, {
    method: "POST",
    body: JSON.stringify({ application_id: applicationId }),
  });
}

/**
 * Verify payment
 */
export async function verifyPayment(
  accessToken: string,
  data: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }
): Promise<{ detail: string }> {
  return authFetch("/api/payments/verify/", accessToken, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Get user's orders
 */
export async function getOrders(accessToken: string): Promise<PaginatedResponse<Order>> {
  return authFetch<PaginatedResponse<Order>>("/api/payments/orders/", accessToken);
}
