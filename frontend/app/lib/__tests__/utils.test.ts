import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { cn, formatRelativeTime, formatDuration } from "../utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("a", "b")).toBe("a b");
  });
  it("applies conditional classes", () => {
    expect(cn("base", true && "active", false && "inactive")).toBe("base active");
  });
  it("resolves Tailwind conflicts via twMerge", () => {
    expect(cn("p-2", "p-4")).toBe("p-4");
  });
  it("handles undefined and null gracefully", () => {
    expect(cn("a", undefined, null)).toBe("a");
  });
});

describe("formatRelativeTime", () => {
  const FIXED_NOW = new Date("2025-01-01T12:00:00Z").getTime();
  let nowSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    nowSpy = vi.spyOn(Date, "now").mockReturnValue(FIXED_NOW);
  });
  afterEach(() => nowSpy.mockRestore());

  it("returns 'just now' for recent events (< 60s)", () => {
    expect(formatRelativeTime(new Date(FIXED_NOW - 30_000))).toBe("just now");
  });
  it("returns minutes ago", () => {
    expect(formatRelativeTime(new Date(FIXED_NOW - 5 * 60_000))).toBe("5m ago");
  });
  it("returns hours ago", () => {
    expect(formatRelativeTime(new Date(FIXED_NOW - 3 * 3_600_000))).toBe("3h ago");
  });
  it("returns days ago", () => {
    expect(formatRelativeTime(new Date(FIXED_NOW - 10 * 86_400_000))).toBe("10d ago");
  });
  it("returns months ago", () => {
    expect(formatRelativeTime(new Date(FIXED_NOW - 45 * 86_400_000))).toBe("1mo ago");
  });
  it("returns years ago", () => {
    expect(formatRelativeTime(new Date(FIXED_NOW - 400 * 86_400_000))).toBe("1y ago");
  });
  it("accepts a numeric timestamp", () => {
    expect(formatRelativeTime(FIXED_NOW - 90_000)).toBe("1m ago");
  });
});

describe("formatDuration", () => {
  it("formats seconds only", () => {
    expect(formatDuration(45)).toBe("45s");
  });
  it("formats minutes with no hours", () => {
    expect(formatDuration(90)).toBe("1m");
  });
  it("formats hours and minutes", () => {
    expect(formatDuration(3_661)).toBe("1h 1m");
  });
  it("handles zero duration", () => {
    expect(formatDuration(0)).toBe("0s");
  });
  it("formats exactly 60 seconds as 1m", () => {
    expect(formatDuration(60)).toBe("1m");
  });
});
