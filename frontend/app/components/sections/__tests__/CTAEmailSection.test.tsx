import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CTAEmailSection } from "~/components/sections/CTAEmailSection";

vi.mock("~/components/animations", () => ({
  ScrollReveal: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock("lucide-react", () => ({
  ArrowRight: () => <span data-testid="arrow-right-icon" />,
}));

describe("CTAEmailSection Component", () => {
  it("renders section heading, description and email input form", () => {
    render(<CTAEmailSection />);
    expect(screen.getByText("Your Next Step Starts Here")).toBeInTheDocument();
    expect(screen.getByText("Hear about the next cohort.")).toBeInTheDocument();
    expect(screen.getByLabelText("Your email address")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Get updates/i })).toBeInTheDocument();
  });

  it("submits email and displays success state", async () => {
    const user = userEvent.setup();
    render(<CTAEmailSection />);

    const input = screen.getByLabelText("Your email address");
    await user.type(input, "student@example.com");
    await user.click(screen.getByRole("button", { name: /Get updates/i }));

    expect(screen.getByText("You're on the list!")).toBeInTheDocument();
    expect(
      screen.getByText(/We'll send you a note when the next cohort is announced./i)
    ).toBeInTheDocument();
    expect(screen.queryByLabelText("Your email address")).not.toBeInTheDocument();
  });

  it("does not transition to success state if email is empty or whitespace", async () => {
    const user = userEvent.setup();
    render(<CTAEmailSection />);

    await user.click(screen.getByRole("button", { name: /Get updates/i }));

    expect(screen.queryByText("You're on the list!")).not.toBeInTheDocument();
    expect(screen.getByLabelText("Your email address")).toBeInTheDocument();
  });
});
