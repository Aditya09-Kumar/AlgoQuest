import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import { LoginForm } from "../LoginForm";
import { useAuth } from "~/lib/auth";
import { useToast } from "~/lib/toast";

vi.mock("~/lib/auth", () => ({
  useAuth: vi.fn(),
}));

vi.mock("~/lib/toast", () => ({
  useToast: vi.fn(),
}));

vi.mock("~/lib/analytics", () => ({
  AnalyticsEvent: { AUTH_SUBMITTED: "auth_submitted", AUTH_FAILED: "auth_failed" },
  track: vi.fn(),
}));

describe("LoginForm component", () => {
  const mockLogin = vi.fn();
  const mockRequestOtp = vi.fn();
  const mockLoginWithOtp = vi.fn();
  const mockToastSuccess = vi.fn();
  const mockToastError = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuth).mockReturnValue({
      login: mockLogin,
      requestOtp: mockRequestOtp,
      loginWithOtp: mockLoginWithOtp,
    } as any);
    vi.mocked(useToast).mockReturnValue({
      success: mockToastSuccess,
      error: mockToastError,
    } as any);
  });

  it("renders email and password inputs by default", () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter your password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign In" })).toBeInTheDocument();
  });

  it("toggles password visibility", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    const passwordInput = screen.getByPlaceholderText("Enter your password");
    expect(passwordInput).toHaveAttribute("type", "password");

    const toggleBtn = screen.getByLabelText("Show password");
    await user.click(toggleBtn);
    expect(passwordInput).toHaveAttribute("type", "text");

    await user.click(screen.getByLabelText("Hide password"));
    expect(passwordInput).toHaveAttribute("type", "password");
  });

  it("submits password login successfully", async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValueOnce(undefined);
    const onSuccess = vi.fn();

    render(
      <MemoryRouter>
        <LoginForm onSuccess={onSuccess} />
      </MemoryRouter>
    );

    await user.type(screen.getByPlaceholderText("you@example.com"), "test@example.com");
    await user.type(screen.getByPlaceholderText("Enter your password"), "password123");
    await user.click(screen.getByRole("button", { name: "Sign In" }));

    expect(mockLogin).toHaveBeenCalledWith("test@example.com", "password123");
    await waitFor(() => {
      expect(mockToastSuccess).toHaveBeenCalledWith("Welcome back!");
      expect(onSuccess).toHaveBeenCalled();
    });
  });

  it("switches to OTP mode and sends code", async () => {
    const user = userEvent.setup();
    mockRequestOtp.mockResolvedValueOnce({ message: "Sent" });

    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    );

    await user.click(screen.getByText("Use a one-time code instead"));
    expect(screen.getByRole("button", { name: "Send code" })).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("you@example.com"), "otp@example.com");
    await user.click(screen.getByRole("button", { name: "Send code" }));

    expect(mockRequestOtp).toHaveBeenCalledWith("otp@example.com");
    await waitFor(() => {
      expect(screen.getByPlaceholderText("6-digit code")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Verify & Sign in" })).toBeInTheDocument();
    });
  });
});
