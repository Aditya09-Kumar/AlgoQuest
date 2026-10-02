import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { AuthProvider, useAuth } from "../auth";
import { api } from "~/lib/api";
import { getDeviceIdentity } from "~/lib/device";

vi.mock("~/lib/api", () => ({
  api: {
    getCurrentUser: vi.fn(),
    login: vi.fn(),
    signup: vi.fn(),
    logout: vi.fn(),
    requestLoginOtp: vi.fn(),
    verifyLoginOtp: vi.fn(),
  },
}));

vi.mock("~/lib/device", () => ({
  getDeviceIdentity: vi.fn().mockResolvedValue({
    deviceUuid: "test-uuid-123",
    fingerprintHash: "test-fp-123",
  }),
}));

function AuthConsumer() {
  const { user, isAuthenticated, isLoading, login, logout, signup } = useAuth();
  if (isLoading) return <div>Loading auth...</div>;
  return (
    <div>
      <span data-testid="auth-state">{isAuthenticated ? "logged-in" : "logged-out"}</span>
      <span data-testid="user-email">{user?.email || "none"}</span>
      <button onClick={() => login("test@example.com", "pass123")}>Do Login</button>
      <button onClick={() => signup("Test User", "test@example.com", "1234567890", "pass123")}>Do Signup</button>
      <button onClick={() => logout()}>Do Logout</button>
    </div>
  );
}

describe("AuthProvider and useAuth", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("throws error when useAuth used outside AuthProvider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<AuthConsumer />)).toThrow(
      "useAuth must be used within an AuthProvider"
    );
    consoleError.mockRestore();
  });

  it("initializes as logged out when no token exists in localStorage", async () => {
    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading auth...")).toBeNull();
    });
    expect(screen.getByTestId("auth-state").textContent).toBe("logged-out");
    expect(screen.getByTestId("user-email").textContent).toBe("none");
  });

  it("restores user session when token exists and api.getCurrentUser succeeds", async () => {
    localStorage.setItem("auth_token", "saved-token");
    vi.mocked(api.getCurrentUser).mockResolvedValue({
      user: {
        id: "1",
        email: "existing@example.com",
        name: "Existing User",
        phone: "1234567890",
        avatar: "",
      },
    });

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("auth-state").textContent).toBe("logged-in");
    });
    expect(screen.getByTestId("user-email").textContent).toBe("existing@example.com");
  });

  it("clears token when api.getCurrentUser fails", async () => {
    localStorage.setItem("auth_token", "invalid-token");
    vi.mocked(api.getCurrentUser).mockRejectedValue(new Error("Unauthorized"));

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("auth-state").textContent).toBe("logged-out");
    });
    expect(localStorage.getItem("auth_token")).toBeNull();
  });

  it("performs login and saves token", async () => {
    const user = userEvent.setup();
    vi.mocked(api.login).mockResolvedValue({
      token: "jwt-token-abc",
      user: {
        id: "2",
        email: "test@example.com",
        name: "Test User",
        phone: "",
        avatar: "",
      },
    });

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await waitFor(() => expect(screen.queryByText("Loading auth...")).toBeNull());
    await user.click(screen.getByText("Do Login"));

    expect(api.login).toHaveBeenCalledWith("test@example.com", "pass123", "test-uuid-123", "test-fp-123");
    expect(localStorage.getItem("auth_token")).toBe("jwt-token-abc");
    expect(screen.getByTestId("auth-state").textContent).toBe("logged-in");
    expect(screen.getByTestId("user-email").textContent).toBe("test@example.com");
  });

  it("performs logout and removes token", async () => {
    const user = userEvent.setup();
    localStorage.setItem("auth_token", "my-token");
    vi.mocked(api.getCurrentUser).mockResolvedValue({
      user: { id: "1", email: "user@example.com", name: "User", phone: "", avatar: "" },
    });
    vi.mocked(api.logout).mockResolvedValue({ success: true });

    render(
      <AuthProvider>
        <AuthConsumer />
      </AuthProvider>
    );

    await waitFor(() => expect(screen.getByTestId("auth-state").textContent).toBe("logged-in"));
    await user.click(screen.getByText("Do Logout"));

    expect(api.logout).toHaveBeenCalled();
    expect(localStorage.getItem("auth_token")).toBeNull();
    expect(screen.getByTestId("auth-state").textContent).toBe("logged-out");
  });
});
