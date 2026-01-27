/**
 * API Client for the Cohort App
 *
 * This module provides a centralized API client that abstracts all data fetching.
 * Currently uses mock API routes that return static data.
 *
 * To switch to a real backend:
 * 1. Update API_BASE_URL to point to your backend
 * 2. The response format should match the current mock API responses
 */

import type { Cohort } from "~/data/cohorts";

// Configuration - Django backend URL
const API_BASE_URL = "http://localhost:8000";

interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  originalPrice?: number;
  price?: number;
  pricePerMonth?: number;
  gstRate: number;
  total: number;
  description: string;
  highlight: boolean;
}

interface CohortsResponse {
  cohorts: Cohort[];
  pricingPlans: PricingPlan[];
}

interface CohortResponse {
  cohort: Cohort;
  pricingPlans: PricingPlan[];
}

interface OrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  applicationId: string;
  demoMode: boolean;
}

interface PaymentVerifyResponse {
  success: boolean;
  message: string;
  paymentId?: string;
}

// Auth types
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface AuthError {
  error: string;
}

// Enrollment types
export interface Enrollment {
  id: string;
  userId: string;
  cohortId: string;
  cohortSlug: string;
  paymentId?: string;
  orderId?: string;
  amount: number;
  status: "pending" | "active" | "completed" | "refunded";
  enrolledAt: string;
  expiresAt?: string;
}

export interface EnrollmentsResponse {
  enrollments: Enrollment[];
}

export interface EnrollmentCheckResponse {
  enrolled: boolean;
  authenticated: boolean;
  enrollment?: Enrollment;
}

/**
 * Fetch wrapper with error handling
 */
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: "Request failed" }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
}

/**
 * API Methods
 */
export const api = {
  /**
   * Fetch all cohorts
   */
  async getCohorts(): Promise<CohortsResponse> {
    return apiFetch<CohortsResponse>("/api/cohorts");
  },

  /**
   * Fetch a single cohort by slug
   */
  async getCohortBySlug(slug: string): Promise<CohortResponse> {
    return apiFetch<CohortResponse>(`/api/cohorts/${slug}`);
  },

  /**
   * Create a payment order
   * Note: This uses the existing Razorpay integration
   */
  async createOrder(data: {
    name: string;
    email: string;
    phone: string;
    cohortId: string;
    paymentPlan: string;
    amount: number;
  }): Promise<OrderResponse> {
    return apiFetch<OrderResponse>("/api/order", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  /**
   * Verify payment after Razorpay callback
   * Note: This uses the existing Razorpay integration
   */
  async verifyPayment(data: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
    applicationId: string;
  }): Promise<PaymentVerifyResponse> {
    return apiFetch<PaymentVerifyResponse>("/api/payment/verify", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Auth methods

  /**
   * Login with email and password
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    return apiFetch<AuthResponse>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  },

  /**
   * Sign up with name, email, phone, and password
   */
  async signup(name: string, email: string, phone: string, password: string): Promise<AuthResponse> {
    return apiFetch<AuthResponse>("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, phone, password }),
    });
  },

  /**
   * Logout the current user
   */
  async logout(): Promise<{ success: boolean }> {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    return apiFetch<{ success: boolean }>("/api/auth/logout", {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
  },

  /**
   * Get current authenticated user
   */
  async getCurrentUser(): Promise<{ user: User }> {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (!token) {
      throw new Error("Not authenticated");
    }
    return apiFetch<{ user: User }>("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  // Enrollment methods

  /**
   * Get current user's enrollments
   */
  async getEnrollments(): Promise<EnrollmentsResponse> {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (!token) {
      throw new Error("Not authenticated");
    }
    return apiFetch<EnrollmentsResponse>("/api/enrollments", {
      headers: { Authorization: `Bearer ${token}` },
    });
  },

  /**
   * Check if user is enrolled in a cohort
   */
  async checkEnrollment(cohortId: string): Promise<EnrollmentCheckResponse> {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    return apiFetch<EnrollmentCheckResponse>(
      `/api/enrollments/check?cohortId=${encodeURIComponent(cohortId)}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );
  },

  /**
   * Create a new enrollment
   */
  async createEnrollment(data: {
    cohortId: string;
    cohortSlug: string;
    paymentId?: string;
    orderId?: string;
    amount: number;
  }): Promise<{ enrollment: Enrollment }> {
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (!token) {
      throw new Error("Not authenticated");
    }
    return apiFetch<{ enrollment: Enrollment }>("/api/enrollments", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    });
  },
};

export type { Cohort, PricingPlan, CohortsResponse, CohortResponse, OrderResponse, PaymentVerifyResponse };
