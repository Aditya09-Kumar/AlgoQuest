import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\routes\dashboard.tsx"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add import formatDuration from "~/lib/utils"
if 'formatDuration' not in content:
    content = content.replace('import { cn } from "~/lib/utils";', 'import { cn, formatDuration } from "~/lib/utils";')

# Add "Estimated Time Left" below the progress bar
progress_bar = """                          <div className="w-full bg-surface-2 rounded-full h-2 mb-4">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.min(progress.progressPercent, 100)}%`,
                              }}
                            />
                          </div>"""
                          
new_progress_bar = """                          <div className="w-full bg-surface-2 rounded-full h-2 mb-2">
                            <div
                              className="h-full bg-primary rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.min(progress.progressPercent, 100)}%`,
                              }}
                            />
                          </div>
                          {progress.remainingDuration > 0 && (
                            <div className="text-xs text-muted text-right mb-4">
                              <Clock className="w-3 h-3 inline mr-1" />
                              Estimated Time Left: {formatDuration(progress.remainingDuration)}
                            </div>
                          )}"""

content = content.replace(progress_bar, new_progress_bar)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated dashboard.tsx")
