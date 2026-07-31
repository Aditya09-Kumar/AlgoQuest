import { useState, useEffect, useCallback } from "react";

export interface RecentLesson {
  lessonId: number;
  lessonTitle: string;
  lessonUrl: string;
  moduleId?: number;
  cohortSlug: string;
  cohortName: string;
  type: string;
  viewedAt: number;
}

const STORAGE_KEY = "algoquest_recent_lessons_v1";
const MAX_LESSONS = 10;

export function useRecentLessons() {
  const [recentLessons, setRecentLessons] = useState<RecentLesson[]>([]);

  const loadLessons = useCallback(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setRecentLessons(parsed);
        }
      }
    } catch (e) {
      console.error("Failed to parse recent lessons from localStorage", e);
      // Handle corrupted storage safely by resetting it
      localStorage.removeItem(STORAGE_KEY);
      setRecentLessons([]);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadLessons();
  }, [loadLessons]);

  // Synchronize across browser tabs
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        loadLessons();
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [loadLessons]);

  const addRecentLesson = useCallback((lesson: Omit<RecentLesson, "viewedAt">) => {
    setRecentLessons((prev) => {
      // Prevent duplicate writes and maintain order (latest first)
      const filtered = prev.filter((l) => l.lessonId !== lesson.lessonId || l.cohortSlug !== lesson.cohortSlug);
      
      const newLesson: RecentLesson = {
        ...lesson,
        viewedAt: Date.now(),
      };
      
      const updated = [newLesson, ...filtered].slice(0, MAX_LESSONS);
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save recent lessons to localStorage", e);
      }
      
      return updated;
    });
  }, []);

  return { recentLessons, addRecentLesson };
}
