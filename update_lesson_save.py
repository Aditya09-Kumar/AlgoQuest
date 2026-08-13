import re

file_path = r"c:\ISSUES\AlgoQuest-LMS\backend\curriculum\models.py"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

save_method = """
    def save(self, *args, **kwargs):
        # Initialize default duration if not set
        if not self.estimated_duration_seconds:
            if self.lesson_type == 'notes':
                self.estimated_duration_seconds = 300  # 5 mins
            elif self.lesson_type == 'mcq':
                self.estimated_duration_seconds = 600  # 10 mins (we can refine this based on question count later)
        super().save(*args, **kwargs)
"""

# Insert save method before __str__
str_method_idx = content.find("def __str__(self):", content.find("class Lesson("))
content = content[:str_method_idx] + save_method + "    " + content[str_method_idx:]

with open(file_path, "w", encoding="utf-8") as f:
    f.write(content)

print("Added save() to Lesson model")
