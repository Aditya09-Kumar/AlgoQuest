import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\lib\api.ts"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace("  isFreePreview: boolean;\n\n  completed?: boolean;", "  isFreePreview: boolean;\n  estimatedDurationSeconds?: number;\n\n  completed?: boolean;")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed api.ts CurriculumLesson")
