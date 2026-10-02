import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { FAQSection } from "../FAQSection";

describe("FAQSection component", () => {
  it("renders section heading and default faqs", () => {
    render(<FAQSection />);
    expect(screen.getByText("Good Questions")).toBeInTheDocument();
    expect(screen.getByText("Are enrollments open right now?")).toBeInTheDocument();
    expect(screen.getByText("What is the difference between a live cohort and a self-paced course?")).toBeInTheDocument();
  });

  it("expands and collapses faq items on click", async () => {
    const user = userEvent.setup();
    render(<FAQSection />);

    const firstQuestionBtn = screen.getByRole("button", { name: "Are enrollments open right now?" });
    expect(firstQuestionBtn).toHaveAttribute("aria-expanded", "true");

    const secondQuestionBtn = screen.getByRole("button", { name: "What is the difference between a live cohort and a self-paced course?" });
    expect(secondQuestionBtn).toHaveAttribute("aria-expanded", "false");

    await user.click(secondQuestionBtn);
    expect(secondQuestionBtn).toHaveAttribute("aria-expanded", "true");
    expect(firstQuestionBtn).toHaveAttribute("aria-expanded", "false");
  });

  it("renders custom provided faqs", () => {
    const customFaqs = [
      { question: "Custom Question 1?", answer: "Custom Answer 1" },
      { question: "Custom Question 2?", answer: "Custom Answer 2" },
    ];
    render(<FAQSection faqs={customFaqs} />);
    expect(screen.getByText("Custom Question 1?")).toBeInTheDocument();
    expect(screen.getByText("Custom Question 2?")).toBeInTheDocument();
  });
});
