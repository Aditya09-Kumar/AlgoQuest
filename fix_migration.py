import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\migrations\0012_lesson_estimated_duration_seconds.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

content = content.replace("),\n    ,\n        migrations.RunPython", "),\n        migrations.RunPython")

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Fixed migration")
