/**
 * Enrollments Data Store
 *
 * Tracks user enrollments in cohorts (in-memory for now).
 * In production, this would be stored in a database.
 */

export interface Enrollment {
  id: string;
  userId: string;
  cohortId: string;
  cohortSlug: string;
  paymentId?: string;
  orderId?: string;
  amount: number;
  status: "pending" | "active" | "completed" | "refunded";
  enrolledAt: Date;
  expiresAt?: Date;
}

// In-memory enrollments store
const enrollments: Map<string, Enrollment> = new Map();

// Helper to generate enrollment ID
function generateEnrollmentId(): string {
  return `enroll_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * Enrollment store operations
 */
export const enrollmentStore = {
  /**
   * Create a new enrollment
   */
  create(data: {
    userId: string;
    cohortId: string;
    cohortSlug: string;
    paymentId?: string;
    orderId?: string;
    amount: number;
  }): Enrollment {
    const enrollment: Enrollment = {
      id: generateEnrollmentId(),
      userId: data.userId,
      cohortId: data.cohortId,
      cohortSlug: data.cohortSlug,
      paymentId: data.paymentId,
      orderId: data.orderId,
      amount: data.amount,
      status: "active",
      enrolledAt: new Date(),
    };

    enrollments.set(enrollment.id, enrollment);
    return enrollment;
  },

  /**
   * Get enrollment by ID
   */
  getById(id: string): Enrollment | undefined {
    return enrollments.get(id);
  },

  /**
   * Get all enrollments for a user
   */
  getByUserId(userId: string): Enrollment[] {
    const userEnrollments: Enrollment[] = [];
    for (const enrollment of enrollments.values()) {
      if (enrollment.userId === userId) {
        userEnrollments.push(enrollment);
      }
    }
    return userEnrollments.sort(
      (a, b) => b.enrolledAt.getTime() - a.enrolledAt.getTime()
    );
  },

  /**
   * Check if user is enrolled in a specific cohort
   */
  isEnrolled(userId: string, cohortId: string): boolean {
    for (const enrollment of enrollments.values()) {
      if (
        enrollment.userId === userId &&
        enrollment.cohortId === cohortId &&
        enrollment.status === "active"
      ) {
        return true;
      }
    }
    return false;
  },

  /**
   * Get enrollment for a specific user and cohort
   */
  getByUserAndCohort(userId: string, cohortId: string): Enrollment | undefined {
    for (const enrollment of enrollments.values()) {
      if (enrollment.userId === userId && enrollment.cohortId === cohortId) {
        return enrollment;
      }
    }
    return undefined;
  },

  /**
   * Update enrollment status
   */
  updateStatus(
    id: string,
    status: Enrollment["status"]
  ): Enrollment | undefined {
    const enrollment = enrollments.get(id);
    if (enrollment) {
      enrollment.status = status;
      enrollments.set(id, enrollment);
      return enrollment;
    }
    return undefined;
  },

  /**
   * Update enrollment with payment details
   */
  updatePayment(
    id: string,
    paymentId: string,
    orderId: string
  ): Enrollment | undefined {
    const enrollment = enrollments.get(id);
    if (enrollment) {
      enrollment.paymentId = paymentId;
      enrollment.orderId = orderId;
      enrollment.status = "active";
      enrollments.set(id, enrollment);
      return enrollment;
    }
    return undefined;
  },

  /**
   * Get all enrollments (admin use)
   */
  getAll(): Enrollment[] {
    return Array.from(enrollments.values()).sort(
      (a, b) => b.enrolledAt.getTime() - a.enrolledAt.getTime()
    );
  },
};
