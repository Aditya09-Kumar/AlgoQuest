import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

save_method = """
    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        # Sync duration back to the lesson
        if self.lesson and self.lesson.estimated_duration_seconds != self.duration_seconds:
            self.lesson.estimated_duration_seconds = self.duration_seconds
            self.lesson.save(update_fields=['estimated_duration_seconds'])
"""

# Insert save method before effective_video_url property
prop_idx = content.find("    @property\n    def effective_video_url(self):")
content = content[:prop_idx] + save_method + "\n" + content[prop_idx:]

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Added save() to Video model")
