import re

dash_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\dashboard.tsx"
curr_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

# Fix dashboard.tsx
with open(dash_file, "r", encoding="utf-8") as f:
    dash = f.read()

# 1. Add remainingDuration to ProgressInfo at line 127
old_info = """            const info: ProgressInfo = {
              progressPercent: e.progressPercent ?? 0,
              lessonsCompleted: e.lessonsCompleted ?? 0,
              totalLessons: e.totalLessons ?? 0,
            };"""
new_info = """            const info: ProgressInfo = {
              progressPercent: e.progressPercent ?? 0,
              lessonsCompleted: e.lessonsCompleted ?? 0,
              totalLessons: e.totalLessons ?? 0,
              remainingDuration: e.remainingDuration ?? 0,
            };"""
dash = dash.replace(old_info, new_info)

# 2. Fix import formatDuration in dashboard.tsx
if "formatDuration" not in dash[:dash.find("export default function Dashboard()")]:
    dash = 'import { formatDuration } from "~/lib/utils";\n' + dash

with open(dash_file, "w", encoding="utf-8") as f:
    f.write(dash)

# Fix curriculum.tsx
with open(curr_file, "r", encoding="utf-8") as f:
    curr = f.read()

# 3. Fix import formatDuration in curriculum.tsx
if "formatDuration" not in curr[:curr.find("export default function CurriculumPage()")]:
    curr = 'import { formatDuration } from "~/lib/utils";\n' + curr

# 4. Fix estimatedDurationSeconds ?? 0
curr = curr.replace("lesson.estimatedDurationSeconds > 0", "(lesson.estimatedDurationSeconds ?? 0) > 0")

with open(curr_file, "w", encoding="utf-8") as f:
    f.write(curr)

print("Fixed frontend TS errors")
