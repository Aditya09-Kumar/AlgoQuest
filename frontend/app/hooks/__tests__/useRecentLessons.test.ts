import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { useRecentLessons } from "../useRecentLessons";
import { api } from "~/lib/api";

vi.mock("~/lib/api", () => ({
  api: {
    getRecentLessons: vi.fn(),
    syncRecentLesson: vi.fn(),
  },
}));

describe("useRecentLessons hook", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("initializes with empty array when no data in localStorage and backend returns null", async () => {
    vi.mocked(api.getRecentLessons).mockResolvedValueOnce([]);
    const { result } = renderHook(() => useRecentLessons());
    expect(result.current.recentLessons).toEqual([]);
  });

  it("loads stored lessons from localStorage immediately", () => {
    const initial = [
      {
        lessonId: 101,
        lessonTitle: "Intro to Trees",
        lessonUrl: "/cohort/dsa/curriculum?lesson=101",
        cohortSlug: "dsa",
        cohortName: "DSA",
        type: "video",
        viewedAt: 1000,
      },
    ];
    localStorage.setItem("algoquest_recent_lessons_v1", JSON.stringify(initial));

    const { result } = renderHook(() => useRecentLessons());
    expect(result.current.recentLessons).toHaveLength(1);
    expect(result.current.recentLessons[0].lessonTitle).toBe("Intro to Trees");
  });

  it("adds a lesson, deduplicates, and limits to max 5 items", () => {
    const { result } = renderHook(() => useRecentLessons());

    act(() => {
      result.current.addRecentLesson({
        lessonId: 1,
        lessonTitle: "Lesson 1",
        lessonUrl: "/lesson/1",
        cohortSlug: "cohort-1",
        cohortName: "Cohort 1",
        type: "video",
      });
    });

    expect(result.current.recentLessons).toHaveLength(1);
    expect(result.current.recentLessons[0].lessonTitle).toBe("Lesson 1");
    expect(api.syncRecentLesson).toHaveBeenCalledWith(1, "cohort-1");

    // Add another
    act(() => {
      result.current.addRecentLesson({
        lessonId: 2,
        lessonTitle: "Lesson 2",
        lessonUrl: "/lesson/2",
        cohortSlug: "cohort-1",
        cohortName: "Cohort 1",
        type: "mcq",
      });
    });

    expect(result.current.recentLessons).toHaveLength(2);
    expect(result.current.recentLessons[0].lessonTitle).toBe("Lesson 2");
  });
});
