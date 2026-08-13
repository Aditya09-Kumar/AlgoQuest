import re

curr_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

with open(curr_file, "r", encoding="utf-8") as f:
    curr = f.read()

curr = curr.replace(
    "<span>{formatDuration(lesson.estimatedDurationSeconds)}</span>",
    "<span>{formatDuration(lesson.estimatedDurationSeconds ?? 0)}</span>"
)

with open(curr_file, "w", encoding="utf-8") as f:
    f.write(curr)

print("Fixed formatDuration argument")
