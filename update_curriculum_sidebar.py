import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\cohort.$slug.curriculum.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add import formatDuration
if 'formatDuration' not in content:
    content = content.replace('import { cn } from "~/lib/utils";', 'import { cn, formatDuration } from "~/lib/utils";')

# We need to find where the lesson is rendered in the sidebar.
# Look for <span className="text-sm"> or similar.
# In the sidebar, it probably uses:
# {lesson.video?.durationDisplay && ( <span className="text-xs text-muted ml-auto shrink-0">{lesson.video.durationDisplay}</span> )}
# We can replace this to use lesson.estimatedDurationSeconds if it exists.
# Let's search for durationDisplay in the file first to know what to replace.
