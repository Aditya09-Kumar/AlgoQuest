import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { TestimonialsCarousel } from "../TestimonialsCarousel";

describe("TestimonialsCarousel component", () => {
  it("renders section title, first testimonial, and learner rating", () => {
    render(<TestimonialsCarousel />);
    expect(screen.getByText(/Real learners/i)).toBeInTheDocument();
    expect(screen.getByText("Riya Sharma")).toBeInTheDocument();
    expect(screen.getAllByText("4.6/5").length).toBeGreaterThan(0);
    expect(screen.getByLabelText("Go to testimonial 1")).toHaveAttribute("aria-current", "true");
  });

  it("navigates to next and previous testimonials", async () => {
    const user = userEvent.setup();
    render(<TestimonialsCarousel />);

    const nextBtn = screen.getByRole("button", { name: "Next testimonial" });
    await user.click(nextBtn);
    expect(screen.getByLabelText("Go to testimonial 2")).toHaveAttribute("aria-current", "true");

    const prevBtn = screen.getByRole("button", { name: "Previous testimonial" });
    await user.click(prevBtn);
    expect(screen.getByLabelText("Go to testimonial 1")).toHaveAttribute("aria-current", "true");
  });

  it("allows clicking pagination dot to select slide", async () => {
    const user = userEvent.setup();
    render(<TestimonialsCarousel />);

    const dot3 = screen.getByLabelText("Go to testimonial 3");
    await user.click(dot3);
    expect(dot3).toHaveAttribute("aria-current", "true");
  });
});
