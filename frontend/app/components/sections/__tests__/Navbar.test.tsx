import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import { Navbar } from "../Navbar";
import { useAuth } from "~/lib/auth";
import { useTheme } from "~/lib/theme";

vi.mock("~/lib/auth", () => ({
  useAuth: vi.fn(),
}));

vi.mock("~/lib/theme", () => ({
  useTheme: vi.fn(),
}));

vi.mock("~/components/GlobalSearch", () => ({
  GlobalSearch: () => <button>Search</button>,
}));

vi.mock("~/components/auth/UserMenu", () => ({
  UserMenu: () => <div data-testid="user-menu">User Menu</div>,
}));

describe("Navbar component", () => {
  const mockToggleColorMode = vi.fn();
  const mockLogout = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useTheme).mockReturnValue({
      colorMode: "dark",
      toggleColorMode: mockToggleColorMode,
      theme: "red-500",
      setTheme: vi.fn(),
      colors: {} as any,
    });
  });

  it("renders navbar links and Log in button when unauthenticated", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      logout: mockLogout,
    } as any);

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole("banner", { name: "Main navigation" })).toBeInTheDocument();
    expect(screen.getByText("Log in")).toBeInTheDocument();
    expect(screen.getByText("Limited Seats")).toBeInTheDocument();
    expect(screen.getByText("Enrollment Closed!")).toBeInTheDocument();
  });

  it("renders UserMenu when authenticated", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "1", name: "Bob", email: "bob@example.com", avatar: "" },
      isAuthenticated: true,
      isLoading: false,
      logout: mockLogout,
    } as any);

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByTestId("user-menu")).toBeInTheDocument();
    expect(screen.queryByText("Log in")).toBeNull();
  });

  it("handles theme toggle click", async () => {
    const user = userEvent.setup();
    vi.mocked(useAuth).mockReturnValue({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      logout: mockLogout,
    } as any);

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const themeToggleBtn = screen.getByRole("button", { name: "Switch to light theme" });
    await user.click(themeToggleBtn);
    expect(mockToggleColorMode).toHaveBeenCalledTimes(1);
  });

  it("toggles mobile menu and displays links and actions", async () => {
    const user = userEvent.setup();
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "1", name: "Bob", email: "bob@example.com", avatar: "" },
      isAuthenticated: true,
      isLoading: false,
      logout: mockLogout,
    } as any);

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    const mobileMenuBtn = screen.getByRole("button", { name: "Open menu" });
    await user.click(mobileMenuBtn);

    expect(screen.getByRole("button", { name: "Close menu" })).toBeInTheDocument();
    expect(screen.getByText("Sign out")).toBeInTheDocument();
    expect(screen.getByText("Get cohort updates →")).toBeInTheDocument();

    await user.click(screen.getByText("Sign out"));
    expect(mockLogout).toHaveBeenCalledTimes(1);
  });
});
