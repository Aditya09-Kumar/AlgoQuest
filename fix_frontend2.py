import re

api_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\lib\api.ts"
dash_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\dashboard.tsx"
curr_file = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

# 1. API
with open(api_file, "r", encoding="utf-8") as f:
    api = f.read()

# Fix duplicates
# ModuleProgressInfo
bad_progress = """  lessonsCompleted: number;
  totalLessons: number;
  totalDuration: number;
  completedDuration: number;
  remainingDuration: number;
  totalDuration: number;
  completedDuration: number;
  remainingDuration: number;"""
good_progress = """  lessonsCompleted: number;
  totalLessons: number;
  totalDuration: number;
  completedDuration: number;
  remainingDuration: number;"""
api = api.replace(bad_progress, good_progress)

# Add estimatedDurationSeconds to CurriculumLesson
if "export interface CurriculumLesson {" in api:
    api = api.replace(
        "export interface CurriculumLesson {\n  id: number;\n  title: string;\n  description?: string;\n  order: number;\n  lessonType: string;\n  isFreePreview: boolean;\n  completed: boolean;",
        "export interface CurriculumLesson {\n  id: number;\n  title: string;\n  description?: string;\n  order: number;\n  lessonType: string;\n  isFreePreview: boolean;\n  estimatedDurationSeconds: number;\n  completed: boolean;"
    )

with open(api_file, "w", encoding="utf-8") as f:
    f.write(api)

# 2. Dashboard import
with open(dash_file, "r", encoding="utf-8") as f:
    dash = f.read()

if "import { cn, formatDuration } from" not in dash:
    dash = dash.replace('import { cn } from', 'import { cn, formatDuration } from')
else:
    # already imported? wait, the error said Cannot find name 'formatDuration'
    # maybe cn is not imported from ~/lib/utils?
    if 'import { formatDuration }' not in dash:
        dash = 'import { formatDuration } from "~/lib/utils";\n' + dash

with open(dash_file, "w", encoding="utf-8") as f:
    f.write(dash)
    
# 3. Curriculum import
with open(curr_file, "r", encoding="utf-8") as f:
    curr = f.read()

if "import { cn, formatDuration } from" not in curr:
    curr = curr.replace('import { cn } from', 'import { cn, formatDuration } from')
else:
    if 'import { formatDuration }' not in curr:
        curr = 'import { formatDuration } from "~/lib/utils";\n' + curr

with open(curr_file, "w", encoding="utf-8") as f:
    f.write(curr)

print("Fixed frontend again")
