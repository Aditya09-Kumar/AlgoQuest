import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\dashboard.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

bad_type = """type ProgressInfo = {
  progressPercent: number;
  lessonsCompleted: number;
  totalLessons: number;
};"""
good_type = """type ProgressInfo = {
  progressPercent: number;
  lessonsCompleted: number;
  totalLessons: number;
  remainingDuration: number;
};"""
content = content.replace(bad_type, good_type)

# Fix how ProgressInfo is constructed
# progress = enrollmentData.progressPercent !== undefined ...
old_progress_construct = """                  progressPercent: e.progressPercent ?? 0,
                  lessonsCompleted: e.lessonsCompleted ?? 0,
                  totalLessons: e.totalLessons ?? 0,"""
new_progress_construct = """                  progressPercent: e.progressPercent ?? 0,
                  lessonsCompleted: e.lessonsCompleted ?? 0,
                  totalLessons: e.totalLessons ?? 0,
                  remainingDuration: e.remainingDuration ?? 0,"""
content = content.replace(old_progress_construct, new_progress_construct)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed dashboard.tsx ProgressInfo")
