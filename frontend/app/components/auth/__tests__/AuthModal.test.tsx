import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router";
import { AuthModal } from "../AuthModal";

vi.mock("~/lib/auth", () => ({
  useAuth: () => ({
    login: vi.fn(),
    signup: vi.fn(),
    requestOtp: vi.fn(),
    loginWithOtp: vi.fn(),
  }),
}));

vi.mock("~/lib/toast", () => ({
  useToast: () => ({ success: vi.fn(), error: vi.fn() }),
}));

vi.mock("~/lib/analytics", () => ({
  AnalyticsEvent: { AUTH_MODAL_OPENED: "auth_modal_opened" },
  track: vi.fn(),
}));

describe("AuthModal component", () => {
  it("renders login mode by default", () => {
    render(
      <MemoryRouter>
        <AuthModal isOpen={true} onClose={vi.fn()} />
      </MemoryRouter>
    );

    const signInButtons = screen.getAllByRole("button", { name: "Sign In" });
    expect(signInButtons.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByPlaceholderText("Enter your password")).toBeInTheDocument();
  });

  it("switches to signup mode when tab is clicked", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AuthModal isOpen={true} onClose={vi.fn()} />
      </MemoryRouter>
    );

    const signUpTab = screen.getByRole("button", { name: "Sign Up" });
    await user.click(signUpTab);
    expect(screen.getByPlaceholderText("John Doe")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("9876543210")).toBeInTheDocument();
  });
});
