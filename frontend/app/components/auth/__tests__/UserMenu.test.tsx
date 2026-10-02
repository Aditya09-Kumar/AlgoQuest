import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { MemoryRouter } from "react-router";
import { UserMenu } from "../UserMenu";
import { useAuth } from "~/lib/auth";

vi.mock("~/lib/auth", () => ({
  useAuth: vi.fn(),
}));

describe("UserMenu component", () => {
  const mockLogout = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders null if user is null or loading", () => {
    vi.mocked(useAuth).mockReturnValue({ user: null, isLoading: false, logout: mockLogout } as any);
    const { container } = render(
      <MemoryRouter>
        <UserMenu />
      </MemoryRouter>
    );
    expect(container.firstChild).toBeNull();
  });

  it("renders username button when user is logged in", () => {
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "1", name: "Jane Doe", email: "jane@example.com", avatar: "" },
      isLoading: false,
      logout: mockLogout,
    } as any);

    render(
      <MemoryRouter>
        <UserMenu />
      </MemoryRouter>
    );

    expect(screen.getByRole("button", { name: /User menu for Jane Doe/i })).toBeInTheDocument();
  });

  it("opens menu dropdown on click and displays navigation and sign out", async () => {
    const user = userEvent.setup();
    vi.mocked(useAuth).mockReturnValue({
      user: { id: "1", name: "Jane Doe", email: "jane@example.com", avatar: "" },
      isLoading: false,
      logout: mockLogout,
    } as any);

    render(
      <MemoryRouter>
        <UserMenu />
      </MemoryRouter>
    );

    const trigger = screen.getByRole("button", { name: /User menu for Jane Doe/i });
    await user.click(trigger);

    expect(screen.getByRole("menu")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(screen.getByText("Showcase")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
    expect(screen.getByText("Sign out")).toBeInTheDocument();

    await user.click(screen.getByText("Sign out"));
    expect(mockLogout).toHaveBeenCalledTimes(1);
  });
});
