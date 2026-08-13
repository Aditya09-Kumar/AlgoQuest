import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\frontend\app\lib\utils.ts"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add formatDuration function
format_duration_func = """
export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}
"""

content = content + "\n" + format_duration_func

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Updated utils.ts")
