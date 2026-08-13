import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\lib\api.ts"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add to Lesson interface
content = content.replace("  isFreePreview: boolean;\n  completed: boolean;", "  isFreePreview: boolean;\n  estimatedDurationSeconds: number;\n  completed: boolean;")

# Add to LockedLesson interface
content = content.replace("  isFreePreview: boolean;\n}", "  isFreePreview: boolean;\n  estimatedDurationSeconds: number;\n}")

# Add to Module interface
content = content.replace("  batches: { id: number; name: string }[];", "  durationSeconds: number;\n  batches: { id: number; name: string }[];")

# Add to ModuleProgressInfo
content = content.replace("  lessonsCompleted: number;\n  totalLessons: number;", "  lessonsCompleted: number;\n  totalLessons: number;\n  totalDuration: number;\n  completedDuration: number;\n  remainingDuration: number;")

# Add to CohortProgressInfo
content = content.replace("  lessonsCompleted: number;\n  totalLessons: number;", "  lessonsCompleted: number;\n  totalLessons: number;\n  totalDuration: number;\n  completedDuration: number;\n  remainingDuration: number;")


with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated frontend api.ts interfaces")
