import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { CTASection } from "../CTASection";

vi.mock("~/lib/analytics", () => ({
  AnalyticsEvent: { CTA_CLICKED: "cta_clicked" },
  track: vi.fn(),
}));

describe("CTASection component", () => {
  it("renders default title, description, and CTA button", () => {
    render(<CTASection />);
    expect(screen.getByText("Ready to Transform Your Career?")).toBeInTheDocument();
    expect(screen.getByText("Get Started Today")).toBeInTheDocument();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "#cohorts");
  });

  it("accepts custom title, description, buttonText, and href", () => {
    render(
      <CTASection
        title="Custom Title"
        description="Custom Description"
        buttonText="Join Now"
        href="/custom-cohort"
      />
    );
    expect(screen.getByText("Custom Title")).toBeInTheDocument();
    expect(screen.getByText("Custom Description")).toBeInTheDocument();
    expect(screen.getByText("Join Now")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/custom-cohort");
  });
});
