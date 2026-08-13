import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\dashboard.tsx"
task_path = r"C:\Users\DELL\.gemini\antigravity-ide\brain\7f7176ec-b55c-4192-b2c2-2145e08f715f\task.md"

with open(task_path, "r", encoding="utf-8") as f:
    task = f.read()

task = task.replace("- [ ] ", "- [x] ")

with open(task_path, "w", encoding="utf-8") as f:
    f.write(task)

print("Finished task")
