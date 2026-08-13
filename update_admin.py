import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\admin.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add to list_display
content = content.replace(
    "list_display = ('title', 'module', 'lesson_type', 'order', 'is_published')",
    "list_display = ('title', 'module', 'lesson_type', 'order', 'estimated_duration_seconds', 'is_published')"
)

# Add to search_fields or raw_id_fields if any, but let's just make sure it is in fields if explicitly defined.
# If fields is not defined, it shows up automatically. It looks like it might not be explicitly defined for LessonAdmin.
# Let's check if fields or fieldsets exist in LessonAdmin.

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Added estimated_duration_seconds to LessonAdmin list_display")
