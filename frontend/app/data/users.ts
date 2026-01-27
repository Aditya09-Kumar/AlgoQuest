/**
 * Mock User Data Store
 *
 * This module provides mock user data and session management for development.
 * In production, this would be replaced with a real database.
 */

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  password: string; // In production, this would be hashed
}

export interface Session {
  userId: string;
  createdAt: Date;
  expiresAt: Date;
}

// Mock users database
const users: Map<string, User> = new Map([
  [
    "demo@algoquest.com",
    {
      id: "user_demo_001",
      email: "demo@algoquest.com",
      name: "Demo User",
      phone: "9876543210",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=demo",
      password: "demo123",
    },
  ],
  [
    "test@example.com",
    {
      id: "user_test_002",
      email: "test@example.com",
      name: "Test User",
      phone: "9123456789",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=test",
      password: "test123",
    },
  ],
]);

// Active sessions (token -> session data)
const sessions: Map<string, Session> = new Map();

// Helper to generate a simple token
function generateToken(): string {
  return `token_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}

// Helper to generate user ID
function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * User store operations
 */
export const userStore = {
  /**
   * Find a user by email
   */
  findByEmail(email: string): User | undefined {
    return users.get(email.toLowerCase());
  },

  /**
   * Find a user by ID
   */
  findById(id: string): User | undefined {
    for (const user of users.values()) {
      if (user.id === id) {
        return user;
      }
    }
    return undefined;
  },

  /**
   * Create a new user
   */
  create(data: { name: string; email: string; phone: string; password: string }): User {
    const email = data.email.toLowerCase();

    if (users.has(email)) {
      throw new Error("User already exists");
    }

    const user: User = {
      id: generateUserId(),
      email,
      name: data.name,
      phone: data.phone,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(data.name)}`,
      password: data.password, // In production, hash this
    };

    users.set(email, user);
    return user;
  },

  /**
   * Validate user credentials
   */
  validateCredentials(email: string, password: string): User | null {
    const user = users.get(email.toLowerCase());
    if (user && user.password === password) {
      return user;
    }
    return null;
  },
};

/**
 * Session store operations
 */
export const sessionStore = {
  /**
   * Create a new session for a user
   */
  create(userId: string): { token: string; session: Session } {
    const token = generateToken();
    const session: Session = {
      userId,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    };

    sessions.set(token, session);
    return { token, session };
  },

  /**
   * Get session by token
   */
  get(token: string): Session | undefined {
    const session = sessions.get(token);

    if (session && session.expiresAt > new Date()) {
      return session;
    }

    // Clean up expired session
    if (session) {
      sessions.delete(token);
    }

    return undefined;
  },

  /**
   * Delete a session (logout)
   */
  delete(token: string): boolean {
    return sessions.delete(token);
  },

  /**
   * Get user from token
   */
  getUserFromToken(token: string): User | undefined {
    const session = this.get(token);
    if (session) {
      return userStore.findById(session.userId);
    }
    return undefined;
  },
};

/**
 * Safe user object (without password)
 */
export function toSafeUser(user: User): Omit<User, "password"> {
  const { password, ...safeUser } = user;
  return safeUser;
}
