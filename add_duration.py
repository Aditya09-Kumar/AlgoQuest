import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Add estimated_duration_seconds to Lesson model
lesson_model_start = content.find("class Lesson(models.Model):")
is_free_preview = content.find("is_free_preview = models.BooleanField(default=False)", lesson_model_start)
end_of_line = content.find("\n", is_free_preview)

new_field = """
    estimated_duration_seconds = models.PositiveIntegerField(
        default=0,
        help_text="Estimated duration in seconds (e.g., 300 for 5 mins). For videos, this can be synced with the video duration."
    )"""

content = content[:end_of_line] + new_field + content[end_of_line:]

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Added estimated_duration_seconds to Lesson model")
