import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { SignupForm } from "../SignupForm";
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

describe("SignupForm component", () => {
  const mockSignup = vi.fn();
  const mockToastSuccess = vi.fn();
  const mockToastError = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useAuth).mockReturnValue({ signup: mockSignup } as any);
    vi.mocked(useToast).mockReturnValue({
      success: mockToastSuccess,
      error: mockToastError,
    } as any);
  });

  it("renders all form fields", () => {
    render(<SignupForm />);
    expect(screen.getByPlaceholderText("John Doe")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("9876543210")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("At least 6 characters")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Confirm your password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Create Account" })).toBeInTheDocument();
  });

  it("validates phone number requirement", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);

    await user.type(screen.getByPlaceholderText("John Doe"), "Test Student");
    await user.type(screen.getByPlaceholderText("you@example.com"), "student@example.com");
    await user.type(screen.getByPlaceholderText("9876543210"), "123");
    await user.type(screen.getByPlaceholderText("At least 6 characters"), "password123");
    await user.type(screen.getByPlaceholderText("Confirm your password"), "password123");

    await user.click(screen.getByRole("button", { name: "Create Account" }));
    expect(mockToastError).toHaveBeenCalledWith("Please enter a valid 10-digit phone number");
    expect(mockSignup).not.toHaveBeenCalled();
  });

  it("validates password mismatch", async () => {
    const user = userEvent.setup();
    render(<SignupForm />);

    await user.type(screen.getByPlaceholderText("John Doe"), "Test Student");
    await user.type(screen.getByPlaceholderText("you@example.com"), "student@example.com");
    await user.type(screen.getByPlaceholderText("9876543210"), "9876543210");
    await user.type(screen.getByPlaceholderText("At least 6 characters"), "password123");
    await user.type(screen.getByPlaceholderText("Confirm your password"), "mismatch123");

    await user.click(screen.getByRole("button", { name: "Create Account" }));
    expect(mockToastError).toHaveBeenCalledWith("Passwords do not match");
    expect(mockSignup).not.toHaveBeenCalled();
  });

  it("submits valid signup form", async () => {
    const user = userEvent.setup();
    mockSignup.mockResolvedValueOnce(undefined);
    const onSuccess = vi.fn();

    render(<SignupForm onSuccess={onSuccess} />);

    await user.type(screen.getByPlaceholderText("John Doe"), "Alice Smith");
    await user.type(screen.getByPlaceholderText("you@example.com"), "alice@example.com");
    await user.type(screen.getByPlaceholderText("9876543210"), "9876543210");
    await user.type(screen.getByPlaceholderText("At least 6 characters"), "password123");
    await user.type(screen.getByPlaceholderText("Confirm your password"), "password123");

    await user.click(screen.getByRole("button", { name: "Create Account" }));

    expect(mockSignup).toHaveBeenCalledWith("Alice Smith", "alice@example.com", "9876543210", "password123");
    await waitFor(() => {
      expect(mockToastSuccess).toHaveBeenCalledWith("Account created! Welcome aboard.");
      expect(onSuccess).toHaveBeenCalled();
    });
  });
});
