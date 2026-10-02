import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { VideoSection } from "../VideoSection";

vi.mock("~/lib/theme", () => ({
  useTheme: () => ({ colorMode: "dark" }),
}));

describe("VideoSection component", () => {
  it("renders heading and embedded YouTube iframe", () => {
    render(<VideoSection />);
    expect(screen.getByText("See It in Action")).toBeInTheDocument();
    expect(screen.getByText(/Build it/i)).toBeInTheDocument();

    const iframe = screen.getByTitle("AlgoQuest — Don't just learn it. Build it.");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", expect.stringContaining("youtube.com/embed/"));
  });
});
