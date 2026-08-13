import re

curr_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

with open(curr_file, "r", encoding="utf-8") as f:
    curr = f.read()

# Add import at the top if it's not already there properly
if 'import { formatDuration } from "~/lib/utils";' not in curr:
    curr = 'import { formatDuration } from "~/lib/utils";\n' + curr

with open(curr_file, "w", encoding="utf-8") as f:
    f.write(curr)

print("Fixed import")
